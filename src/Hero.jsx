import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { REELS } from "./reels.js";
import { easeOut, Arrow } from "./motion.jsx";

const WORDS = ["All 7 to 12 minutes.", "Four under 100 views.", "Six cuts, 30 seconds."];
const reduce = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function Swap() {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (reduce()) return;
    const t = setInterval(() => setI((v) => (v + 1) % WORDS.length), 2900);
    return () => clearInterval(t);
  }, []);
  return (
    <span className="relative block overflow-hidden pb-[0.16em] text-[0.66em] sm:text-[1em]">
      <AnimatePresence mode="wait" initial={false}>
        <motion.span key={i} className="it inline-flex whitespace-pre text-hot" initial="h" animate="s" exit="x">
          {WORDS[i].split("").map((c, k) => (
            <motion.span key={k} className="inline-block whitespace-pre"
              variants={{ h: { y: "100%", opacity: 0, filter: "blur(8px)" }, s: { y: 0, opacity: 1, filter: "blur(0px)" }, x: { y: "-100%", opacity: 0, filter: "blur(6px)", transition: { duration: 0.22, delay: k * 0.007, ease: "easeIn" } } }}
              transition={{ duration: 0.6, delay: k * 0.02, ease: easeOut }}>{c}</motion.span>
          ))}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

/* The live element: one finished cut playing, and under it the 12-minute source with the playhead
   moving through the exact seconds this cut was lifted from. */
function Cutting({ r, onPick }) {
  const v = useRef(null);
  const [t, setT] = useState(0);
  const segs = r.segs;
  const D = segs.reduce((a, [s, e]) => a + (e - s), 0);
  let acc = 0, src = segs[0][0];
  for (const [s, e] of segs) { if (t <= acc + (e - s)) { src = s + (t - acc); break; } acc += e - s; src = e; }
  return (
    <div className="relative mx-auto w-full max-w-[420px]">
      <motion.div initial={{ opacity: 0, y: 40, filter: "blur(10px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} transition={{ duration: 1.2, delay: 0.25, ease: easeOut }}
        className="relative mx-auto w-[78%] overflow-hidden rounded-[16px] border border-line bg-ink2 shadow-[0_60px_140px_-40px_rgba(255,35,109,.35)]">
        <video ref={v} src={r.file} poster={r.poster} autoPlay muted loop playsInline onTimeUpdate={(e) => setT(Math.min(e.currentTarget.currentTime, D))}
          className="block aspect-[9/16] w-full object-cover" aria-label={`Cut: ${r.hook}`} />
        <button onClick={onPick} className="absolute bottom-3 left-3 rounded-full bg-ink/70 px-3.5 py-2 text-[12.5px] font-medium backdrop-blur transition hover:bg-ink">Open in the player</button>
      </motion.div>
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.6, ease: easeOut }} className="mt-6">
        <div className="flex items-baseline justify-between text-[12.5px] text-mute">
          <span>Source: your “{r.source}” ad, {fmt(r.srcLen)}</span>
          <span className="tnum font-mono text-paper/80">{fmt(src)}</span>
        </div>
        <div className="relative mt-2.5 h-9 overflow-hidden rounded-[8px] bg-ink3">
          {Array.from({ length: 48 }).map((_, k) => <span key={k} className="absolute top-0 h-full w-px bg-white/5" style={{ left: `${(k / 48) * 100}%` }} />)}
          {segs.map(([s, e], k) => (
            <span key={k} className="absolute top-0 h-full bg-hot/35" style={{ left: `${(s / r.srcLen) * 100}%`, width: `${Math.max(((e - s) / r.srcLen) * 100, 0.6)}%` }} />
          ))}
          <span className="absolute top-0 h-full w-[2px] bg-sun shadow-[0_0_12px_rgba(248,216,74,.9)]" style={{ left: `${(src / r.srcLen) * 100}%` }} />
        </div>
        <p className="mt-2.5 text-[12.5px] text-mute">Pink is what made the cut. The rest stays in the long version.</p>
      </motion.div>
    </div>
  );
}

export const fmt = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

export default function Hero({ onPick }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const ty = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const vy = useTransform(scrollYProgress, [0, 1], [0, -120]);
  return (
    <section ref={ref} id="top" className="grain relative overflow-hidden pb-20 pt-[124px] sm:pb-28 sm:pt-[156px]">
      <div aria-hidden className="pointer-events-none absolute -right-40 top-10 h-[620px] w-[620px] rounded-full bg-hot/10 blur-[120px]" />
      <div className="relative mx-auto grid max-w-[1280px] grid-cols-[minmax(0,1fr)] items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.3fr_.9fr]">
        <motion.div style={{ y: ty }}>
          <p className="rise text-[13.5px] font-medium tracking-[0.02em] text-mute">For the Marketing Consultant (Meta Ads) role</p>
          <h1 className="rise kin mt-6 text-[clamp(48px,6.9vw,108px)] leading-[0.95]" style={{ animationDelay: ".06s" }}>
            <span className="block">Seven ads live.</span>
            <Swap />
          </h1>
          <p className="rise mt-7 max-w-[560px] text-[17.5px] leading-[1.6] text-paper/75" style={{ animationDelay: ".16s" }}>
            Your page launched seven Meta ads on 2 and 3 December. Every one is a 7 to 12 minute video, and four of them show under 100 impressions in the Ad Library. You sell fifty ads from two hours on camera, so I did that to your own footage: six finished cuts, about thirty seconds each.
          </p>
          <div className="rise mt-9 flex flex-col gap-3 sm:flex-row" style={{ animationDelay: ".24s" }}>
            <a href="#watch" className="group inline-flex h-[52px] items-center justify-center gap-2 rounded-full bg-hot px-7 text-[15px] font-medium text-white transition hover:brightness-110 active:scale-[.98]">Watch the six <Arrow className="h-4 w-4 transition group-hover:translate-x-0.5" /></a>
            <a href="#live" className="inline-flex h-[52px] items-center justify-center rounded-full border border-line px-7 text-[15px] font-medium transition hover:border-paper/40">See what's live</a>
          </div>
        </motion.div>
        <motion.div style={{ y: vy }}>
          <Cutting r={REELS[0]} onPick={() => onPick(0)} />
        </motion.div>
      </div>
    </section>
  );
}
