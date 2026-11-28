import { useEffect, useMemo, useRef, useState } from "react";

const T = {
  wave: 1500, // wave + hii
  bubbleOut: 3300,
  waveEnd: 3500,
  msg0: 3500, 
  msg1: 4900, // Welcome to my portfolio!
  msg2: 6500, // Just waddling things into place....
  loadDuration: 3000,
  jumpGap: 200, // pause after 100% before the jump
  jumpLen: 1100, // time from jump start until the fade begins
  fade: 900,
};
const JUMP_AT = T.msg2 + T.loadDuration + T.jumpGap;
const EXIT_AT = JUMP_AT + T.jumpLen;

const MESSAGES = [
  { text: "", cls: "pg-msg--big", leaveAfter: 0.9 },
  { text: "Welcome to my portfolio!", cls: "pg-msg--big", leaveAfter: 1.15 },
  { text: "Just waddling things into place... 🐧", cls: "pg-msg--small" },
];

function Penguin({ waving }) {
  return (
    <svg
      className={`pg-svg${waving ? " is-waving" : ""}`}
      viewBox="0 0 200 230"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <radialGradient id="pgBody" cx="35%" cy="22%" r="90%">
          <stop offset="0" stopColor="#5b49a3" />
          <stop offset=".42" stopColor="#2e2163" />
          <stop offset="1" stopColor="#0f0a26" />
        </radialGradient>
        <radialGradient id="pgFlipper" cx="30%" cy="20%" r="95%">
          <stop offset="0" stopColor="#6a57a8" />
          <stop offset="1" stopColor="#1f1545" />
        </radialGradient>
        <radialGradient id="pgBelly" gradientUnits="userSpaceOnUse" cx="90" cy="100" r="100">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset=".7" stopColor="#f3edff" />
          <stop offset="1" stopColor="#cfc0f2" />
        </radialGradient>
        <linearGradient id="pgBeak" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffc95e" />
          <stop offset="1" stopColor="#ff8a1f" />
        </linearGradient>
        <linearGradient id="pgFoot" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffb347" />
          <stop offset="1" stopColor="#f2711c" />
        </linearGradient>
        <linearGradient id="pgScarf" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#b79cff" />
          <stop offset="1" stopColor="#7c3aed" />
        </linearGradient>
      </defs>

      {/* feet */}
      <ellipse cx="72" cy="208" rx="21" ry="10" fill="url(#pgFoot)" />
      <ellipse cx="128" cy="208" rx="21" ry="10" fill="url(#pgFoot)" />

      {/* body */}
      <ellipse cx="100" cy="124" rx="70" ry="82" fill="url(#pgBody)" stroke="#a78bfa" strokeOpacity=".3" strokeWidth="1.5" />

      {/* hair tuft */}
      <path d="M98 44 C93 32 104 25 109 32" stroke="#6650b0" strokeWidth="4.5" strokeLinecap="round" fill="none" />

      {/* belly + face patch */}
      <g fill="url(#pgBelly)">
        <ellipse cx="100" cy="152" rx="44" ry="44" />
        <circle cx="78" cy="96" r="27" />
        <circle cx="122" cy="96" r="27" />
        <ellipse cx="100" cy="112" rx="38" ry="26" />
      </g>

      {/* left flipper (idle sway) */}
      <g className="pg-flip-l">
        <g transform="translate(200 0) scale(-1 1)">
          <path
            d="M148 112 C166 114 184 138 184 170 C178 178 168 172 164 164 C156 148 148 136 142 126 Z"
            fill="url(#pgFlipper)"
          />
        </g>
      </g>

      {/* right flipper (waves) */}
      <g className={`pg-flip-r${waving ? " is-waving" : ""}`}>
        <path
          d="M148 112 C166 114 184 138 184 170 C178 178 168 172 164 164 C156 148 148 136 142 126 Z"
          fill="url(#pgFlipper)"
        />
      </g>

      {/* scarf (glows softly) */}
      <g className="pg-scarf">
        <path d="M38 130 Q100 162 162 130 L166 146 Q100 182 34 146 Z" fill="url(#pgScarf)" />
        <path d="M44 136 Q100 164 156 136" stroke="#fff" strokeOpacity=".3" strokeWidth="3" strokeLinecap="round" fill="none" />
        <path d="M118 160 Q132 164 138 188 L120 194 Q116 174 110 162 Z" fill="#7c4ddb" />
      </g>

      {/* eyes */}
      <g className="pg-eye" style={{ transformOrigin: "78px 94px" }}>
        <ellipse cx="78" cy="94" rx="7.5" ry="9" fill="#1b1030" />
        <circle cx="80.6" cy="90.6" r="3" fill="#fff" />
        <circle cx="75.8" cy="97.6" r="1.4" fill="#fff" opacity=".9" />
      </g>
      <g className="pg-eye" style={{ transformOrigin: "122px 94px" }}>
        <ellipse cx="122" cy="94" rx="7.5" ry="9" fill="#1b1030" />
        <circle cx="124.6" cy="90.6" r="3" fill="#fff" />
        <circle cx="119.8" cy="97.6" r="1.4" fill="#fff" opacity=".9" />
      </g>

      {/* blush */}
      <ellipse cx="62" cy="108" rx="9" ry="5.5" fill="#ff8fb4" opacity=".55" />
      <ellipse cx="138" cy="108" rx="9" ry="5.5" fill="#ff8fb4" opacity=".55" />

      {/* beak */}
      <path d="M90 104 Q100 97 110 104 Q109 115 100 117 Q91 115 90 104 Z" fill="url(#pgBeak)" />
      <ellipse cx="97" cy="104" rx="3.5" ry="1.6" fill="#fff" opacity=".45" />

      {/* mouth: gentle smile, opens into a happy grin while waving */}
      <path className="pg-closed" d="M92 121 Q100 128 108 121" stroke="#9a3f12" strokeWidth="2.4" strokeLinecap="round" fill="none" />
      <g className="pg-open">
        <path d="M91 120 Q100 137 109 120 Z" fill="#7a1f3d" />
        <ellipse cx="100" cy="127" rx="4.2" ry="2.6" fill="#ff7a9c" />
      </g>

      {/* head gloss */}
      <ellipse cx="72" cy="60" rx="21" ry="9" fill="#fff" opacity=".22" transform="rotate(-28 72 60)" />
    </svg>
  );
}

function Letters({ text }) {
  let i = 0;
  const words = text.split(" ");
  return words.map((word, w) => (
    <span key={w}>
      <span className="pg-word">
        {Array.from(word).map((ch, c) => (
          <span key={c} className="pg-letter" style={{ "--i": i++ }}>
            {ch}
          </span>
        ))}
      </span>
      {w < words.length - 1 ? " " : null}
    </span>
  ));
}

function Loader({ active }) {
  const [p, setP] = useState(0);

  useEffect(() => {
    if (!active) return;
    let raf;
    let start;
    const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
    const tick = (now) => {
      if (start === undefined) start = now;
      const t = Math.min((now - start) / T.loadDuration, 1);
      setP(ease(t));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active]);

  const pct = Math.round(p * 100);
  return (
    <div className={`pg-loader${active ? " is-on" : ""}`}>
      <div className="pg-bar" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct}>
        <div className="pg-fill" style={{ width: `${pct}%` }} />
      </div>
      <div className="pg-meta">
        <span>
          Almost there! <span className="pg-paw">🐾</span>
        </span>
        <span className="pg-pct">{pct}%</span>
      </div>
    </div>
  );
}

export default function PenguinIntro({ onFinish, once = false, storageKey = "penguin-intro-seen" }) {
  const [visible, setVisible] = useState(() => {
    if (!once) return true;
    try {
      return sessionStorage.getItem(storageKey) !== "1";
    } catch {
      return true;
    }
  });
  const [phase, setPhase] = useState("enter"); // enter → wave → idle → jump
  const [bubble, setBubble] = useState(null); // null | "in" | "out"
  const [msg, setMsg] = useState(-1);
  const [leaving, setLeaving] = useState(false);

  const timers = useRef([]);
  const finished = useRef(false);

  const finish = () => {
    if (finished.current) return;
    finished.current = true;
    if (once) {
      try {
        sessionStorage.setItem(storageKey, "1");
      } catch {
        /* ignore */
      }
    }
    setVisible(false);
    onFinish?.();
  };

  // Already seen this session → tell the parent immediately.
  useEffect(() => {
    if (!visible && !finished.current) {
      finished.current = true;
      onFinish?.();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Master timeline
  useEffect(() => {
    if (!visible) return;
    const at = (ms, fn) => timers.current.push(setTimeout(fn, ms));

    at(T.wave, () => {
      setPhase("wave");
      setBubble("in");
    });
    at(T.bubbleOut, () => setBubble("out"));
    at(T.waveEnd, () => setPhase("idle"));
    at(T.msg0, () => setMsg(0));
    at(T.msg1, () => setMsg(1));
    at(T.msg2, () => setMsg(2));
    at(JUMP_AT, () => setPhase("jump"));
    at(EXIT_AT, () => setLeaving(true));
    at(EXIT_AT + T.fade, finish);

    return () => timers.current.forEach(clearTimeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visible]);

  // Lock page scroll while the intro is up
  useEffect(() => {
    if (!visible) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [visible]);

  const skip = () => {
    timers.current.forEach(clearTimeout);
    setLeaving(true);
    setTimeout(finish, T.fade);
  };

  const flakes = useMemo(
    () =>
      Array.from({ length: 26 }, () => ({
        left: Math.random() * 100,
        size: 2 + Math.random() * 3.5,
        dur: 9 + Math.random() * 10,
        delay: -Math.random() * 14,
        dx: Math.random() * 90 - 45,
        o: 0.55 + Math.random() * 0.45,
      })),
    []
  );

  if (!visible) return null;

  const waving = phase === "wave";
  const bobbing = phase === "wave" || phase === "idle";
  const current = MESSAGES[msg];
  const colors = ["#a78bfa", "#8b5cf6", "#c4b5fd", "#e9d5ff"];

  return (
    <div
      className={`pg-root${leaving ? " is-leaving" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-label="Welcome"
    >
      <style>{CSS}</style>

      <div className="pg-vignette" aria-hidden="true" />

      <div className="pg-snow" aria-hidden="true">
        {flakes.map((f, i) => (
          <span
            key={i}
            className="pg-flake"
            style={{
              left: `${f.left}%`,
              width: f.size,
              height: f.size,
              "--d": `${f.dur}s`,
              "--dl": `${f.delay}s`,
              "--dx": `${f.dx}px`,
              "--o": f.o,
            }}
          />
        ))}
      </div>

      <div className="pg-content">
        <div className="pg-stage">
          <div className="pg-aura" aria-hidden="true" />
          <div className="pg-orbits" aria-hidden="true">
            <span className="pg-orbit pg-orbit--1" />
            <span className="pg-orbit pg-orbit--2" />
            <span className="pg-orbit pg-orbit--3" />
            <span className="pg-orbit pg-orbit--arc" />
            <span className="pg-orbit pg-orbit--arc2" />
          </div>
          <div className={`pg-shadow pg-shadow--${phase === "jump" ? "jump" : phase === "enter" ? "enter" : "rest"}`} />

          <div className={`pg-penguin pg-penguin--${phase}`}>
            {bubble && (
              <div className="pg-bubble-anchor">
                <div className={`pg-bubble${bubble === "out" ? " is-out" : ""}`}>
                  Hiii! <span className="pg-wavehand">👋</span>
                </div>
              </div>
            )}
            <div className={`pg-bob${bobbing ? " is-on" : ""}`}>
              <Penguin waving={waving} />
            </div>
          </div>

          <div className={`pg-burst${phase === "jump" ? " is-on" : ""}`} aria-hidden="true">
            {Array.from({ length: 10 }, (_, i) => (
              <i key={i} style={{ "--a": `${i * 36}deg`, "--c": colors[i % colors.length] }}>
                {i % 2 ? "✧" : "✦"}
              </i>
            ))}
          </div>
        </div>

        <div className="pg-text" role="status" aria-live="polite">
          {current && (
            <div
              key={msg}
              className={`pg-msg ${current.cls}`}
              style={current.leaveAfter ? { animation: `pgMsgOut .3s ease-in ${current.leaveAfter}s forwards` } : undefined}
            >
              <Letters text={current.text} />
            </div>
          )}
        </div>

        <Loader active={msg === 2} />
      </div>

      <button type="button" className="pg-skip" onClick={skip}>
        Skip intro
      </button>
    </div>
  );
}

/* ------------------------------- CSS -------------------------------- */
const CSS = `
/* Theme tokens — point these at your portfolio's variables if you like,
   e.g. --pg-accent-rgb: var(--accent-rgb);  Typography is inherited from the page. */
.pg-root{
  --pg-bg:#08070B;
  --pg-accent:#8b5cf6;
  --pg-accent-soft:#a78bfa;
  --pg-accent-pale:#c4b5fd;
  --pg-accent-rgb:139,92,246;
  --pg-soft-rgb:167,139,250;
  --pg-text:#f4f0ff;
  --pg-muted:#b8a9e6;

  position:fixed;inset:0;z-index:99999;display:grid;place-items:center;overflow:hidden;
  font-family:inherit;color:var(--pg-text);background:var(--pg-bg);
  transition:opacity .9s ease,transform .9s cubic-bezier(.4,0,.2,1),filter .9s ease;
}
.pg-root.is-leaving{opacity:0;transform:scale(1.04);filter:blur(6px);pointer-events:none}
.pg-root button{font-family:inherit}

.pg-vignette{position:absolute;inset:0;pointer-events:none;
  background:radial-gradient(90vmax 70vmax at 50% 45%,transparent 35%,rgba(0,0,0,.55) 100%)}

/* glow + orbital rings, centred behind the penguin */
.pg-aura{position:absolute;left:50%;top:50%;translate:-50% -50%;width:min(130vmin,900px);aspect-ratio:1;
  pointer-events:none;
  background:radial-gradient(closest-side,rgba(var(--pg-accent-rgb),.32),rgba(var(--pg-accent-rgb),.10) 45%,transparent 72%);
  animation:pgAura 5s ease-in-out infinite alternate}
.pg-orbits{position:absolute;left:50%;top:50%;width:0;height:0;pointer-events:none}
.pg-orbit{position:absolute;left:0;top:0;translate:-50% -50%;aspect-ratio:1;border-radius:50%;
  border:1px solid rgba(var(--pg-soft-rgb),.16);animation:pgSpin var(--sp,60s) linear infinite}
.pg-orbit--1{width:min(64vmin,470px);--sp:48s;border-color:rgba(var(--pg-soft-rgb),.20)}
.pg-orbit--2{width:min(94vmin,690px);--sp:80s;animation-direction:reverse;border-color:rgba(var(--pg-soft-rgb),.13)}
.pg-orbit--3{width:min(128vmin,950px);--sp:120s;border-style:dashed;border-color:rgba(var(--pg-soft-rgb),.10)}
.pg-orbit--1::after,.pg-orbit--2::after{content:"";position:absolute;left:50%;top:0;width:6px;height:6px;margin:-3px 0 0 -3px;
  border-radius:50%;background:var(--pg-accent-pale);
  box-shadow:0 0 8px 2px rgba(var(--pg-soft-rgb),.8),0 0 20px rgba(var(--pg-accent-rgb),.6)}
.pg-orbit--2::after{width:4px;height:4px;margin:-2px 0 0 -2px}
.pg-orbit--arc,.pg-orbit--arc2{aspect-ratio:auto;animation:none;border-color:rgba(var(--pg-soft-rgb),.14)}
.pg-orbit--arc{width:min(112vmin,820px);height:min(38vmin,280px);rotate:-16deg}
.pg-orbit--arc2{width:min(100vmin,740px);height:min(30vmin,230px);rotate:22deg;border-color:rgba(var(--pg-soft-rgb),.09)}

/* floating glow particles */
.pg-snow{position:absolute;inset:0;pointer-events:none;overflow:hidden}
.pg-flake{
  position:absolute;bottom:-12px;border-radius:50%;background:var(--pg-accent-pale);
  box-shadow:0 0 6px 1px rgba(var(--pg-soft-rgb),.85),0 0 14px rgba(var(--pg-accent-rgb),.5);
  animation:pgFall var(--d) linear var(--dl) infinite;
}

.pg-content{position:relative;display:flex;flex-direction:column;align-items:center;width:100%;padding:0 20px}

/* stage + penguin */
.pg-stage{position:relative;width:clamp(170px,31vmin,270px);margin-top:clamp(40px,8vh,80px)}
.pg-penguin{position:relative;transform-origin:50% 100%}
.pg-penguin--enter{animation:pgEnter 1.5s ease-out both}
.pg-penguin--jump{animation:pgJump 1.3s ease-in-out forwards}
.pg-bob{transform-origin:50% 100%}
.pg-bob.is-on{animation:pgBob 2.4s ease-in-out infinite}
.pg-svg{display:block;width:100%;height:auto;overflow:visible;transform-origin:50% 100%;
  filter:drop-shadow(0 0 16px rgba(var(--pg-accent-rgb),.35))}
.pg-svg.is-waving{animation:pgTilt 2s ease-in-out both}
.pg-scarf{filter:drop-shadow(0 0 6px rgba(var(--pg-soft-rgb),.75))}

.pg-flip-l{transform-origin:52px 114px;animation:pgSway 2.6s ease-in-out infinite alternate}
.pg-flip-r{transform-origin:148px 114px}
.pg-flip-r.is-waving{animation:pgWave 2s ease-in-out both}
.pg-eye{animation:pgBlink 4s ease-in-out 1.8s infinite}
.pg-open{opacity:0;transition:opacity .2s}
.pg-svg.is-waving .pg-open{opacity:1}
.pg-svg.is-waving .pg-closed{opacity:0}

.pg-shadow{position:absolute;left:8%;right:8%;bottom:1%;height:9%;border-radius:50%;
  background:radial-gradient(closest-side,rgba(var(--pg-accent-rgb),.55),transparent)}
.pg-shadow--enter{animation:pgShIn 1.5s both}
.pg-shadow--jump{animation:pgShJump 1.3s both}

/* speech bubble */
.pg-bubble-anchor{position:absolute;left:50%;bottom:100%;transform:translateX(-50%);margin-bottom:10px;pointer-events:none;z-index:2}
.pg-bubble{
  position:relative;white-space:nowrap;padding:.5em 1.1em;background:#15102b;color:var(--pg-text);
  border:1.5px solid rgba(var(--pg-soft-rgb),.65);border-radius:1.4em;font-weight:600;font-size:clamp(18px,3.8vmin,28px);
  box-shadow:0 0 26px rgba(var(--pg-accent-rgb),.38),inset 0 0 14px rgba(var(--pg-accent-rgb),.14);
  transform-origin:50% 100%;animation:pgPopIn .55s cubic-bezier(.34,1.56,.64,1) both;
}
.pg-bubble.is-out{animation:pgPopOut .35s ease-in both}
.pg-bubble::after{content:"";position:absolute;left:50%;bottom:-.5em;width:.85em;height:.85em;box-sizing:border-box;background:#15102b;
  border-right:1.5px solid rgba(var(--pg-soft-rgb),.65);border-bottom:1.5px solid rgba(var(--pg-soft-rgb),.65);
  transform:translateX(-50%) rotate(45deg);border-radius:0 0 .25em 0}
.pg-wavehand{display:inline-block;transform-origin:70% 80%;animation:pgWaveHand .7s ease-in-out .3s 3}

/* welcome text */
.pg-text{min-height:clamp(56px,10vh,76px);display:grid;place-items:center;margin-top:clamp(14px,3vh,26px);text-align:center}
.pg-msg{font-weight:600;line-height:1.15}
.pg-msg--big{font-size:clamp(26px,6vmin,44px);color:var(--pg-text);text-shadow:0 0 24px rgba(var(--pg-accent-rgb),.55)}
.pg-msg--small{font-size:clamp(17px,3.4vmin,24px);color:var(--pg-muted);font-weight:500}
.pg-word{display:inline-block;white-space:nowrap}
.pg-letter{display:inline-block;animation:pgLetter .6s cubic-bezier(.3,1.5,.5,1) calc(var(--i) * 28ms) both}

/* loader */
.pg-loader{margin-top:clamp(10px,2vh,18px);width:min(78vw,340px);opacity:0;transform:translateY(10px)}
.pg-loader.is-on{opacity:1;transform:none;animation:pgFadeUp .6s ease both}
.pg-bar{position:relative;height:12px;border-radius:999px;background:rgba(255,255,255,.07);overflow:hidden;
  border:1px solid rgba(var(--pg-soft-rgb),.25);box-shadow:inset 0 1px 4px rgba(0,0,0,.5)}
.pg-fill{position:absolute;inset:0 auto 0 0;border-radius:inherit;overflow:hidden;
  background:linear-gradient(90deg,#6d28d9,var(--pg-accent) 55%,var(--pg-accent-pale));
  box-shadow:0 0 14px rgba(var(--pg-accent-rgb),.85),0 0 28px rgba(var(--pg-accent-rgb),.4)}
.pg-fill::after{content:"";position:absolute;inset:0;
  background:linear-gradient(100deg,transparent 30%,rgba(255,255,255,.35) 50%,transparent 70%);
  transform:translateX(-100%);animation:pgShine 1.6s ease-in-out infinite}
.pg-meta{display:flex;justify-content:space-between;align-items:baseline;margin-top:10px;
  font-size:clamp(14px,2.8vmin,17px);color:var(--pg-muted);font-weight:500}
.pg-pct{font-variant-numeric:tabular-nums;font-weight:600;color:var(--pg-text)}
.pg-paw{display:inline-block;animation:pgPaw 1s ease-in-out infinite}

/* sparkle burst at the final jump */
.pg-burst{position:absolute;left:50%;top:48%;width:0;height:0;pointer-events:none}
.pg-burst i{position:absolute;left:0;top:0;font-style:normal;font-size:clamp(16px,3vmin,26px);line-height:1;
  opacity:0;color:var(--c);text-shadow:0 0 10px var(--c);transform:rotate(var(--a)) translateY(0) scale(0)}
.pg-burst.is-on i{animation:pgBurst .8s cubic-bezier(.2,.8,.3,1) .95s both}

/* skip */
.pg-skip{position:absolute;right:max(16px,env(safe-area-inset-right));bottom:max(16px,env(safe-area-inset-bottom));
  padding:8px 16px;border-radius:999px;background:rgba(255,255,255,.05);color:var(--pg-muted);
  border:1px solid rgba(var(--pg-soft-rgb),.3);font:inherit;font-size:14px;cursor:pointer;
  backdrop-filter:blur(6px);animation:pgFadeIn .5s ease 1s both;transition:background .2s,color .2s}
.pg-skip:hover{background:rgba(var(--pg-accent-rgb),.2);color:var(--pg-text)}
.pg-skip:focus-visible{outline:2px solid var(--pg-accent-soft);outline-offset:2px}

/* keyframes */
@keyframes pgEnter{
  0%{transform:translateY(100vh) scale(.9,1.12)}
  45%{transform:translateY(-34px) scale(.94,1.08)}
  60%{transform:translateY(0) scale(1.14,.86)}
  72%{transform:translateY(-18px) scale(.98,1.04)}
  84%{transform:translateY(0) scale(1.05,.96)}
  100%{transform:translateY(0) scale(1,1)}
}
@keyframes pgJump{
  0%{transform:none;opacity:1}
  15%{transform:scale(1.14,.84)}
  40%{transform:translateY(-24vh) scale(.95,1.1) rotate(-6deg)}
  62%{transform:translateY(0) scale(1.12,.88) rotate(0)}
  76%{transform:scale(1.18,1.18);opacity:1}
  100%{transform:translateY(-4vh) scale(0) rotate(20deg);opacity:0}
}
@keyframes pgShIn{
  0%{opacity:0;transform:scale(.2)}
  45%{opacity:.3;transform:scale(.5)}
  60%{opacity:1;transform:scale(1.15)}
  72%{transform:scale(.88)}
  84%{transform:scale(1.05)}
  100%{opacity:1;transform:scale(1)}
}
@keyframes pgShJump{
  0%{opacity:1;transform:scale(1)}
  15%{transform:scale(1.1)}
  40%{opacity:.5;transform:scale(.55)}
  62%{opacity:1;transform:scale(1.15)}
  76%{transform:scale(1.2)}
  100%{opacity:0;transform:scale(0)}
}
@keyframes pgBob{0%,100%{transform:translateY(0) rotate(-1deg)}50%{transform:translateY(-6px) rotate(1.2deg)}}
@keyframes pgWave{
  0%{transform:rotate(0)}
  12%{transform:rotate(-112deg)}
  24%{transform:rotate(-90deg)}
  36%{transform:rotate(-124deg)}
  48%{transform:rotate(-90deg)}
  60%{transform:rotate(-124deg)}
  72%{transform:rotate(-92deg)}
  84%{transform:rotate(-118deg)}
  100%{transform:rotate(0)}
}
@keyframes pgTilt{0%,100%{transform:rotate(0)}20%{transform:rotate(-4deg)}50%{transform:rotate(3deg)}80%{transform:rotate(-2deg)}}
@keyframes pgSway{from{transform:rotate(3deg)}to{transform:rotate(-4deg)}}
@keyframes pgBlink{0%,90%,100%{transform:scaleY(1)}93%{transform:scaleY(.08)}96%{transform:scaleY(1)}}
@keyframes pgPopIn{from{opacity:0;transform:scale(.3) translateY(12px)}to{opacity:1;transform:none}}
@keyframes pgPopOut{from{opacity:1;transform:none}to{opacity:0;transform:scale(.6) translateY(10px)}}
@keyframes pgWaveHand{0%,100%{transform:rotate(0)}30%{transform:rotate(22deg)}70%{transform:rotate(-14deg)}}
@keyframes pgLetter{
  from{opacity:0;transform:translateY(.6em) scale(.7) rotate(-6deg);filter:blur(6px)}
  to{opacity:1;transform:none;filter:blur(0)}
}
@keyframes pgMsgOut{to{opacity:0;transform:translateY(-14px) scale(.96);filter:blur(4px)}}
@keyframes pgFadeUp{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}
@keyframes pgFadeIn{from{opacity:0}to{opacity:1}}
@keyframes pgShine{to{transform:translateX(100%)}}
@keyframes pgPaw{0%,100%{transform:translateY(0) rotate(0)}50%{transform:translateY(-3px) rotate(12deg)}}
@keyframes pgFall{
  0%{transform:translate3d(0,0,0);opacity:0}
  10%{opacity:var(--o)}
  90%{opacity:var(--o)}
  100%{transform:translate3d(var(--dx),-110vh,0);opacity:0}
}
@keyframes pgBurst{
  0%{opacity:1;transform:rotate(var(--a)) translateY(0) scale(.3)}
  70%{opacity:1}
  100%{opacity:0;transform:rotate(var(--a)) translateY(-120px) scale(1.1)}
}
@keyframes pgSpin{to{transform:rotate(360deg)}}
@keyframes pgAura{from{opacity:.75;transform:scale(.96)}to{opacity:1;transform:scale(1.04)}}

@media (prefers-reduced-motion:reduce){
  .pg-penguin,.pg-bob,.pg-svg,.pg-flip-l,.pg-flip-r,.pg-eye,.pg-aura,.pg-orbit,.pg-paw,.pg-fill::after,
  .pg-letter,.pg-bubble,.pg-msg,.pg-burst i,.pg-loader,.pg-shadow,.pg-wavehand{animation:none!important}
  .pg-flake{display:none}
  .pg-bubble.is-out{display:none}
  .pg-penguin--jump{opacity:0;transition:opacity .4s}
}
`;