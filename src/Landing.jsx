// Public landing page shown to anyone who isn't signed in. It explains what
// Signature Design Studio is before asking visitors to sign in, and every
// sign-in button here runs the same Google sign-in that AuthGate already
// uses, so there is no separate sign-up flow: the first sign-in creates the
// account. Signed-in Compass users never see this page; AuthGate sends them
// straight into the app.
//
// Images in /public/landing are cropped from the promo set and use the
// fictional "Anita Home" demo persona, so no real customer data is shown.

const SANS = "'Compass Sans','DM Sans','Hanken Grotesk',system-ui,sans-serif";
const SERIF = "'Compass Serif','Instrument Serif',Georgia,serif";

const CSS = `
.lp{font-family:${SANS};color:#111214;background:#f5f3ef;-webkit-font-smoothing:antialiased;min-height:100vh}
.lp *{box-sizing:border-box}
.lp em{font-family:${SERIF};font-style:italic;font-weight:400;letter-spacing:-.01em}
.lp-wrap{max-width:1200px;margin:0 auto;padding:0 32px}
.lp-dark{background:radial-gradient(110% 90% at 75% 30%,#2a2b2f 0%,#161616 55%,#0e0e0f 100%);color:#fff}
.lp-herosec{background:radial-gradient(90% 100% at 72% 35%,#202123 0%,#1a1a1b 45%,#121213 100%)}
.lp-nav{display:flex;align-items:center;justify-content:space-between;padding:24px 0}
.lp-brand{display:flex;align-items:center;gap:12px;font-weight:700;font-size:17px;letter-spacing:.01em;color:#fff;text-decoration:none}
.lp-mark{width:28px;height:28px;border-radius:50%;border:2px solid currentColor;position:relative;flex:none}
.lp-mark:after{content:'';position:absolute;left:50%;top:3px;bottom:3px;width:2px;background:currentColor;transform:translateX(-50%) rotate(35deg)}
.lp-navbtn{color:#fff;border:1px solid rgba(255,255,255,.28);border-radius:999px;padding:9px 20px;font-size:14px;font-weight:600;cursor:pointer;background:transparent;transition:background .15s}
.lp-navbtn:hover{background:rgba(255,255,255,.1)}
.lp-hero{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,7fr);align-items:center;gap:24px;padding:40px 0 72px}
.lp-eyebrow{font-size:13px;letter-spacing:.22em;text-transform:uppercase;font-weight:500;color:#0a52d6;margin-bottom:18px}
.lp-dark .lp-eyebrow{color:#9db8ff}
.lp h1{font-size:clamp(40px,5.2vw,68px);font-weight:700;letter-spacing:-.02em;line-height:1.04;margin:0 0 22px}
.lp h2{font-size:clamp(30px,3.4vw,44px);font-weight:700;letter-spacing:-.02em;line-height:1.08;margin:0 0 16px}
.lp-lede{font-size:18px;line-height:1.55;color:#4a4f57;margin:0 0 30px;max-width:520px}
.lp-dark .lp-lede{color:#b9bcc3}
.lp-cta{display:inline-flex;align-items:center;justify-content:center;gap:12px;padding:15px 26px;font-size:16px;font-weight:600;border-radius:12px;background:#fff;color:#111214;cursor:pointer;box-shadow:0 10px 30px -10px rgba(0,0,0,.5);transition:transform .15s,box-shadow .15s}
.lp-cta:hover{transform:translateY(-1px);box-shadow:0 14px 34px -10px rgba(0,0,0,.55)}
.lp-cta.blue{background:#0a52d6;color:#fff;box-shadow:0 10px 30px -12px rgba(10,82,214,.7)}
.lp-cta.blue .lp-g{background:#fff;border-radius:50%;padding:3px;width:24px;height:24px}
.lp-note{font-size:13px;color:#8b8f97;margin-top:14px}
.lp-msg{font-size:14px;padding:10px 14px;border-radius:8px;margin:0 0 16px;max-width:460px}
.lp-msg.err{color:#b91c1c;background:#fef2f2}
.lp-msg.info{color:#e5e7eb;background:rgba(255,255,255,.08)}
.lp-herosec{overflow-x:hidden}
.lp-heroimg{display:block;height:auto;width:calc(100% + max(32px, 50vw - 568px));max-width:none;margin-right:calc(-1 * max(32px, 50vw - 568px));-webkit-mask-image:linear-gradient(to right,transparent 0,#000 14%),linear-gradient(to bottom,transparent 0,#000 12%,#000 85%,transparent 100%);-webkit-mask-composite:source-in;mask-image:linear-gradient(to right,transparent 0,#000 14%),linear-gradient(to bottom,transparent 0,#000 12%,#000 85%,transparent 100%);mask-composite:intersect}
.lp-pills{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 30px}
.lp-pill{background:rgba(255,255,255,.08);color:#cfe0ff;border-radius:999px;padding:7px 14px;font-size:14px;font-weight:500}
.lp-steps{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px;padding:80px 0 24px}
.lp-step{background:#fff;border-radius:18px;padding:28px;box-shadow:0 1px 0 rgba(0,0,0,.04),0 18px 40px -28px rgba(0,0,0,.25)}
.lp-num{width:34px;height:34px;border-radius:50%;background:#e8efff;color:#0a52d6;font-weight:700;display:flex;align-items:center;justify-content:center;margin-bottom:16px}
.lp-step h3{font-size:19px;font-weight:700;margin:0 0 8px}
.lp-step p{font-size:15px;line-height:1.55;color:#4a4f57;margin:0}
.lp-sechead{text-align:center;padding:72px 0 8px}
.lp-sechead .lp-lede{margin:0 auto}
.lp-feat{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.25fr);align-items:center;gap:56px;padding:48px 0}
.lp-feat.flip .lp-feattext{order:2}
.lp-feat h3{font-size:clamp(26px,2.6vw,34px);font-weight:700;letter-spacing:-.02em;line-height:1.1;margin:0 0 14px}
.lp-feat p{font-size:17px;line-height:1.6;color:#4a4f57;margin:0}
.lp-featimg{width:100%;height:auto;display:block;border-radius:20px;box-shadow:0 30px 60px -34px rgba(0,0,0,.45)}
.lp-final{text-align:center;padding:88px 0}
.lp-final .lp-lede{margin:0 auto 30px}
.lp-foot{border-top:1px solid rgba(255,255,255,.1);padding:24px 0;font-size:13px;color:#8b8f97;display:flex;justify-content:space-between;gap:16px;flex-wrap:wrap}
@media (max-width:860px){
  .lp-wrap{padding:0 20px}
  .lp-hero{grid-template-columns:1fr;padding:16px 0 48px}
  .lp-heroimg{width:calc(100% + 40px);margin:12px -20px 0;-webkit-mask-image:linear-gradient(to bottom,transparent 0,#000 10%,#000 90%,transparent 100%);mask-image:linear-gradient(to bottom,transparent 0,#000 10%,#000 90%,transparent 100%)}
  .lp-steps{grid-template-columns:1fr;padding-top:56px}
  .lp-feat{grid-template-columns:1fr;gap:24px;padding:32px 0}
  .lp-feat.flip .lp-feattext{order:0}
  .lp-cta{width:100%}
}
`;

function GoogleG() {
  return (
    <svg className="lp-g" width="18" height="18" viewBox="0 0 48 48" aria-hidden="true">
      <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>
      <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/>
      <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78z"/>
      <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>
    </svg>
  );
}

const STEPS = [
  { t: "Sign in with Google", d: "Use your @compass.com account. Your first sign-in sets everything up, so there's nothing else to register for." },
  { t: "Pick a template", d: "Choose a Compass-approved design. Your photo, title, phone numbers and links fill in from your profile." },
  { t: "Copy it into your email", d: "One click copies the finished signature, ready to paste into Gmail, Outlook or Apple Mail." },
];

const FEATURES = [
  {
    img: "/landing/templates.webp",
    alt: "Four signature templates for the demo agent Anita Home",
    eyebrow: "Template library",
    title: <>Many looks. <em>Your</em> details, everywhere.</>,
    body: "Every template pulls from your profile, so trying a new style never means retyping your number or re-uploading your headshot. And every design is already on-brand.",
  },
  {
    img: "/landing/share-link.webp",
    alt: "The signature editor with the Share Link button and a shared signature ready to copy",
    eyebrow: "Share link",
    title: <>Send a signature with <em>one link.</em></>,
    body: "Setting one up for someone else? Send them a link. Whoever opens it gets a ready-to-paste signature with no sign-in needed.",
  },
  {
    img: "/landing/duplicate.webp",
    alt: "A saved signature and its one-click duplicate",
    eyebrow: "One-click duplicate",
    title: <>Make a variation <em>in a click.</em></>,
    body: "Duplicate any saved signature and tweak it for open houses, a new listing or the season, without touching the one you use every day.",
  },
  {
    img: "/landing/sharper.webp",
    alt: "A blurry headshot next to the same headshot saved at high resolution",
    eyebrow: "Sharper images",
    title: <>Crisp on every <em>Retina</em> screen.</>,
    body: "Headshots, logos and images are saved at high resolution, so your signature looks sharp on phones, laptops and 4K monitors.",
  },
];

export default function Landing({ onSignIn, error, signedOutForInactivity }) {
  const SignInButton = ({ blue }) => (
    <button type="button" className={"lp-cta" + (blue ? " blue" : "")} onClick={onSignIn}>
      <GoogleG />
      Sign in with Google
    </button>
  );

  return (
    <div className="lp">
      <style>{CSS}</style>

      <section className="lp-dark lp-herosec">
        <div className="lp-wrap">
          <nav className="lp-nav">
            <span className="lp-brand"><span className="lp-mark" />Signature Design Studio</span>
            <button type="button" className="lp-navbtn" onClick={onSignIn}>Log in</button>
          </nav>

          <div className="lp-hero">
            <div>
              <div className="lp-eyebrow">Built for Compass agents</div>
              <h1>Email signatures, <em>beautifully</em> on&#8209;brand.</h1>
              <p className="lp-lede">
                Pick a Compass-approved template, and your photo, logo and contact details fill in
                automatically. Copy it into Gmail or Outlook in seconds.
              </p>
              <div className="lp-pills">
                <span className="lp-pill">Approved templates</span>
                <span className="lp-pill">Autofill from your profile</span>
                <span className="lp-pill">Share by link</span>
              </div>
              {signedOutForInactivity && (
                <div className="lp-msg info">You were signed out after a period of inactivity. Please sign in again.</div>
              )}
              {error && <div className="lp-msg err">{error}</div>}
              <SignInButton />
              <div className="lp-note">Free for Compass agents · sign in with your @compass.com Google account</div>
            </div>
            <img className="lp-heroimg" src="/landing/hero.webp" width="1776" height="1576"
              alt="Signature Design Studio's editor on a laptop, and the finished signature in an email on a phone" />
          </div>
        </div>
      </section>

      <div className="lp-wrap">
        <div className="lp-steps">
          {STEPS.map((s, i) => (
            <div className="lp-step" key={s.t}>
              <div className="lp-num">{i + 1}</div>
              <h3>{s.t}</h3>
              <p>{s.d}</p>
            </div>
          ))}
        </div>

        <div className="lp-sechead">
          <div className="lp-eyebrow">Why agents use it</div>
          <h2>A professional signature, <em>without the fuss.</em></h2>
          <p className="lp-lede">No HTML, no design software, no broken layouts in your clients' inboxes.</p>
        </div>

        {FEATURES.map((f, i) => (
          <div className={"lp-feat" + (i % 2 ? " flip" : "")} key={f.eyebrow}>
            <div className="lp-feattext">
              <div className="lp-eyebrow">{f.eyebrow}</div>
              <h3>{f.title}</h3>
              <p>{f.body}</p>
            </div>
            <img className="lp-featimg" src={f.img} alt={f.alt} loading="lazy" />
          </div>
        ))}
      </div>

      <section className="lp-dark" style={{ marginTop: 56 }}>
        <div className="lp-wrap">
          <div className="lp-final">
            <h2>Ready for a signature <em>you're proud of?</em></h2>
            <p className="lp-lede">It takes about two minutes to make your first one.</p>
            <SignInButton blue />
            <div className="lp-note">For Compass agents only · @compass.com accounts</div>
          </div>
          <div className="lp-foot">
            <span>Signature Design Studio</span>
            <span>Sign-in is by Google and limited to @compass.com accounts.</span>
          </div>
        </div>
      </section>
    </div>
  );
}
