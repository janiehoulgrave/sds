import { useState, useEffect, useRef } from "react";
import { onAuthStateChanged, signInWithPopup, signOut } from "firebase/auth";
import { auth, googleProvider } from "./firebase.js";
import Landing from "./Landing.jsx";

const ALLOWED_DOMAIN = "compass.com";
const INACTIVITY_LIMIT_MS = 24 * 60 * 60 * 1000; // 24 hours
const LAST_ACTIVITY_KEY = "ss_last_activity";

export default function AuthGate({ children }) {
  const [user, setUser] = useState(null);
  const [checking, setChecking] = useState(true);
  const [error, setError] = useState("");
  const signedOutForInactivity = useRef(false);

  function getLastActivity() {
    const v = localStorage.getItem(LAST_ACTIVITY_KEY);
    return v ? parseInt(v, 10) : null;
  }
  function markActivity() {
    localStorage.setItem(LAST_ACTIVITY_KEY, String(Date.now()));
  }

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (u) => {
      if (u) {
        const last = getLastActivity();
        if (last && Date.now() - last > INACTIVITY_LIMIT_MS) {
          signedOutForInactivity.current = true;
          signOut(auth);
          return;
        }
        markActivity();
      }
      setUser(u);
      setChecking(false);
    });
    return unsubscribe;
  }, []);

  useEffect(() => {
    if (!user) return;
    const events = ["click", "keydown", "scroll", "mousemove"];
    let lastMark = 0;
    function onActivity() {
      const now = Date.now();
      if (now - lastMark > 30000) { markActivity(); lastMark = now; }
    }
    events.forEach(e => window.addEventListener(e, onActivity));

    const interval = setInterval(() => {
      const last = getLastActivity();
      if (last && Date.now() - last > INACTIVITY_LIMIT_MS) {
        signedOutForInactivity.current = true;
        signOut(auth);
      }
    }, 60000);

    return () => {
      events.forEach(e => window.removeEventListener(e, onActivity));
      clearInterval(interval);
    };
  }, [user]);

  async function handleSignIn() {
    setError("");
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const email = result.user.email || "";
      if (!email.endsWith(`@${ALLOWED_DOMAIN}`)) {
        await signOut(auth);
        setError(`Please sign in with your @${ALLOWED_DOMAIN} email address.`);
      } else {
        markActivity();
      }
    } catch (e) {
      setError("Sign-in didn't complete. Please try again.");
    }
  }

  const isAllowed = user && (user.email || "").endsWith(`@${ALLOWED_DOMAIN}`);

  // Public share-link bypass. A #s=<id> link is meant to be openable by
  // anyone the link was sent to -- an agent, not a Compass staff member --
  // with no sign-in required at all. SignatureStudio.jsx has its own
  // PublicSharePreview component that handles this hash directly and is
  // entirely self-contained (including its own optional "Make a Copy to My
  // Account" sign-in flow for whoever wants one), so this just needs to get
  // out of the way and render children immediately rather than making the
  // visitor pass the sign-in wall first. Placed after the "checking" state
  // resolves isn't necessary here since this doesn't depend on auth at all
  // -- it's checked before the checking/isAllowed gates below on purpose,
  // so someone doesn't even see the "Loading..." screen first.
  if (typeof window !== "undefined" && window.location.hash.startsWith("#s=")) {
    return children;
  }

  if (checking) {
    return (
      <div style={{ display:"flex", alignItems:"center", justifyContent:"center", height:"100vh", fontFamily:"sans-serif", color:"#fff", background:"#161616" }}>
        Loading...
      </div>
    );
  }

  if (!isAllowed) {
    return (
      <Landing
        onSignIn={handleSignIn}
        error={error}
        signedOutForInactivity={signedOutForInactivity.current}
      />
    );
  }

  return children;
}
