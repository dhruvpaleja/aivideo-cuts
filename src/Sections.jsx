import { AnimatePresence, motion, useInView } from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";
import { REELS, STILLS } from "./reels.js";
import { easeOut, Reveal, Arrow } from "./motion.jsx";
import { fmt } from "./Hero.jsx";

export function Strip() {
  return (
    <div className="fixed inset-x-0 top-0 z-[60] flex h-8 items-center justify-center bg-hot px-4 text-center text-[12.5px] font-medium text-white">
      Concept by Dhruv Paleja · not AIVideo.com's official site
    </div>
  );
}

export function Nav() {
  const [s, setS] = useState(false);
  useEffect(() => { const f = () => setS(window.scrollY > 40); f(); window.addEventListener("scroll", f, { passive: true }); return () => window.removeEventListener("scroll", f); }, []);
  return (
    <nav className={`fixed inset-x-0 top-8 z-50 transition-colors duration-500 ${s ? "border-b border-line bg-ink/80 backdrop-blur-md" : ""}`}>
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between px-5 sm:px-8">
        <a href="#top" className="kin text-[21px]">aivideo<span className="text-hot">.</span>com <span className="it text-[17px] font-normal tracking-normal text-mute">recut</span></a>
        <div className="hidden items-center gap-8 text-[14px] text-paper/70 md:flex">
          <a href="#live" className="hover:text-paper">What's live</a>
          <a href="#watch" className="hover:text-paper">The six</a>
          <a href="#name" className="hover:text-paper">Your name</a>
          <a href="#plan" className="hover:text-paper">Next 14 days</a>
        </div>
        <a href="#final" className="rounded-full border border-line px-4 py-2 text-[13.5px] font-medium transition hover:border-paper/40">Talk to Dhruv</a>
      </div>
    </nav>
  );
}

export function Marquee() {
  const row = [...STILLS, ...STILLS];
  return (
    <section aria-label="Frames from AIVideo.com's own ads" className="marquee overflow-hidden border-y border-line py-6">
      <div className="track flex w-max gap-3" style={{ animation: "ticker 80s linear infinite" }}>
        {row.map(([f, c], k) => (
          <figure key={k} className="w-[150px] shrink-0 sm:w-[180px]">
            <img src={`./img/${f}.jpg`} alt={`Frame from your ${c} ad`} loading="lazy" className="aspect-[9/16] w-full rounded-[10px] object-cover" />
            <figcaption className="mt-2 text-[12px] text-mute">{c}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

const ADS = [
  { id: "1511481277554814", d: "2 Dec", msg: "Two hours of you on camera a month becomes 50 ads for Meta.", len: 718, low: false },
  { id: "4249165758714396", d: "2 Dec", msg: "Two hours of you on camera a month becomes 50 ads for Meta.", len: 718, low: true },
  { id: "5486885601537218", d: "2 Dec", msg: "Two hours of you on camera a month becomes 50 ads for Meta.", len: 718, low: true },
  { id: "1490767653014352", d: "2 Dec", msg: "I spent $800k on AI ads !!", len: 464, low: true },
  { id: "1160925703468467", d: "3 Dec", msg: "I spent $800k on AI ads !!", len: 439, low: false },
  { id: "3320499288133799", d: "2 Dec", msg: "I spent $800k on AI ads !! The video covers what that taught me…", len: 439, low: true },
  { id: "1773401873764204", d: "2 Dec", msg: "After getting into Y Combinator, I used the Rixon loop…", len: 426, low: false },
];
const MAX = 860;

function Bar({ a, k }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <li ref={ref} className="grid grid-cols-[minmax(0,1fr)] gap-2 border-b border-line py-5 md:grid-cols-[300px_1fr] md:items-center md:gap-8">
      <div>
        <p className="text-[15px] leading-snug text-paper/90">{a.msg}</p>
        <p className="mt-1.5 font-mono text-[11.5px] text-mute">#{a.id} · since {a.d}{a.low && <span className="text-hot"> · under 100 impressions</span>}</p>
      </div>
      <div className="relative h-8">
        <motion.span initial={{ width: 0 }} animate={{ width: inView ? `${(a.len / MAX) * 100}%` : 0 }} transition={{ duration: 1.1, delay: k * 0.06, ease: easeOut }}
          className={`absolute left-0 top-1/2 h-3 -translate-y-1/2 rounded-full ${a.low ? "bg-paper/25" : "bg-paper/55"}`} />
        <span className="absolute top-1/2 h-8 w-[2px] -translate-y-1/2 bg-hot" style={{ left: `${(30 / MAX) * 100}%` }} />
        <motion.span initial={{ opacity: 0 }} animate={{ opacity: inView ? 1 : 0 }} transition={{ delay: 0.9 + k * 0.06 }}
          className="tnum absolute top-1/2 -translate-y-1/2 pl-3 font-mono text-[12.5px] text-paper/80" style={{ left: `${(a.len / MAX) * 100}%` }}>{fmt(a.len)}</motion.span>
      </div>
    </li>
  );
}

export function Live() {
  return (
    <section id="live" className="mx-auto max-w-[1280px] px-5 py-24 sm:px-8 sm:py-32">
      <div className="grid gap-12 lg:grid-cols-[.85fr_1.15fr]">
        <Reveal>
          <p className="text-[13.5px] font-medium text-mute">What's live, from the Ad Library on 6 Dec</p>
          <h2 className="kin mt-4 text-[clamp(36px,4.4vw,64px)] leading-[0.98]">Seven ads. <span className="it font-normal tracking-normal text-paper/60">Three messages, all long.</span></h2>
          <p className="mt-6 max-w-[460px] text-[16.5px] leading-[1.65] text-paper/70">
            The copy is sharp: “50 ads from 2 hours on camera” is a great offer. Look inside the files, though: each one is a complete 20 to 60 second ad with the same six-minute “$800k” talk bolted on after it. The feed decides in the first three seconds. The pink line is thirty.
          </p>
          <p className="mt-4 max-w-[460px] text-[14.5px] leading-[1.6] text-mute">Lengths read from the video files in the Ad Library. “Under 100 impressions” is Meta's own low-impression label.</p>
        </Reveal>
        <Reveal delay={0.08}>
          <ol className="border-t border-line">{ADS.map((a, k) => <Bar key={a.id} a={a} k={k} />)}</ol>
          <div className="mt-3 flex items-center gap-2 text-[12.5px] text-mute"><span className="inline-block h-3 w-[2px] bg-hot" /> 30 seconds, where each of my cuts ends</div>
        </Reveal>
      </div>
    </section>
  );
}

function sentences(beats) {
  const out = []; let cur = null;
  for (const [t, s] of beats) {
    if (!cur) cur = [t, s]; else cur[1] += " " + s;
    if (/[.?!]$/.test(s)) { out.push(cur); cur = null; }
  }
  if (cur) out.push(cur);
  return out;
}

export function Watch({ sel, setSel }) {
  const r = REELS[sel];
  const v = useRef(null);
  const [t, setT] = useState(0);
  const [muted, setMuted] = useState(true);
  const lines = useMemo(() => sentences(r.beats), [r]);
  useEffect(() => { setT(0); const el = v.current; if (el) { el.currentTime = 0; el.play().catch(() => {}); } }, [sel]);
  const cur = lines.reduce((a, l, k) => (t >= l[0] ? k : a), 0);
  return (
    <section id="watch" className="border-t border-line bg-ink2/50 py-24 sm:py-32">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <Reveal>
          <p className="text-[13.5px] font-medium text-mute">The six</p>
          <h2 className="kin mt-4 max-w-[900px] text-[clamp(36px,4.4vw,64px)] leading-[0.98]">One claim per ad. <span className="it font-normal tracking-normal text-paper/60">Hook in frame one, out by thirty seconds.</span></h2>
        </Reveal>
        <div className="mt-14 grid items-start gap-10 lg:grid-cols-[380px_1fr]">
          <Reveal className="mx-auto w-full max-w-[380px]">
            <div className="relative overflow-hidden rounded-[18px] border border-line bg-ink">
              <video ref={v} key={r.id} src={r.file} poster={r.poster} autoPlay muted={muted} loop playsInline onTimeUpdate={(e) => setT(e.currentTarget.currentTime)} className="block aspect-[9/16] w-full object-cover" aria-label={`Ad: ${r.hook}`} />
              <button onClick={() => setMuted((m) => !m)} className="absolute bottom-4 right-4 rounded-full bg-ink/70 px-3.5 py-2 text-[12.5px] font-medium backdrop-blur transition hover:bg-ink">{muted ? "Sound on" : "Mute"}</button>
            </div>
          </Reveal>
          <div>
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Choose an ad">
              {REELS.map((x, k) => (
                <button key={x.id} role="tab" aria-selected={k === sel} onClick={() => setSel(k)}
                  className={`rounded-full border px-4 py-2 text-[14px] transition ${k === sel ? "border-hot bg-hot text-white" : "border-line text-paper/70 hover:border-paper/40 hover:text-paper"}`}>
                  {x.tab}
                </button>
              ))}
            </div>
            <AnimatePresence mode="wait">
              <motion.div key={r.id} initial={{ opacity: 0, y: 14, filter: "blur(6px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} exit={{ opacity: 0, filter: "blur(4px)" }} transition={{ duration: 0.5, ease: easeOut }}>
                <h3 className="kin mt-9 text-[clamp(28px,3.2vw,44px)] leading-[1.04]">{r.hook}</h3>
                <p className="mt-3 text-[14.5px] text-mute">Cut from your “{r.source}” ad ({r.segs.map(([a, b]) => `${fmt(a)}–${fmt(b)}`).join(", ")} of {fmt(r.srcLen)}) · {r.len}s with the end card · your captions kept</p>
                <div className="relative mt-5 h-2 overflow-hidden rounded-full bg-ink3" aria-hidden>
                  {r.segs.map(([a, b], k) => <span key={k} className="absolute top-0 h-full bg-hot" style={{ left: `${(a / r.srcLen) * 100}%`, width: `${Math.max(((b - a) / r.srcLen) * 100, 0.8)}%` }} />)}
                </div>
                <ol className="mt-8 border-t border-line" data-lenis-prevent>
                  {lines.map(([s, txt], k) => (
                    <li key={k}>
                      <button onClick={() => { if (v.current) { v.current.currentTime = s; v.current.play().catch(() => {}); } }}
                        className={`flex w-full items-baseline gap-5 border-b border-line py-3.5 text-left transition ${k === cur ? "text-paper" : "text-paper/45 hover:text-paper/80"}`}>
                        <span className="tnum w-12 shrink-0 font-mono text-[12.5px] text-mute">0:{String(Math.floor(s)).padStart(2, "0")}</span>
                        <span className="text-[16.5px] leading-[1.5]">{txt}</span>
                        {k === cur && <motion.span layoutId="dot" className="ml-auto h-2 w-2 shrink-0 self-center rounded-full bg-hot" />}
                      </button>
                    </li>
                  ))}
                </ol>
                <a href={r.file} download className="mt-7 inline-flex items-center gap-2 text-[14.5px] font-medium text-paper/80 underline decoration-line underline-offset-4 hover:text-paper">Download this ad (MP4, 1080×1920) <Arrow className="h-3.5 w-3.5" /></a>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

const CHAIN = [
  ["The ad", "Page “AI video” · AIVIDEO.COM under the video · Install now", "Prank, pet portrait and ‘AI video in seconds’ creatives, run Dec 2025 to Jun 2026."],
  ["The click", "app.adjust.com → App Store id6738947238", "An install-tracking link. Nothing on the way touches aivideo.com."],
  ["Where they land", "AI Video Generator – ArtReel", "Sold by COOL SUMMER LIMITED. 730 ratings. Not you."],
];

export function Name() {
  const [i, setI] = useState(0);
  return (
    <section id="name" className="mx-auto max-w-[1280px] px-5 py-24 sm:px-8 sm:py-32">
      <div className="grid gap-12 lg:grid-cols-[.9fr_1.1fr]">
        <Reveal>
          <p className="text-[13.5px] font-medium text-mute">Your name, on someone else's ads</p>
          <h2 className="kin mt-4 text-[clamp(36px,4.4vw,64px)] leading-[0.98]">AIVIDEO.COM <span className="it font-normal tracking-normal text-paper/60">sent installs to another app.</span></h2>
          <p className="mt-6 max-w-[470px] text-[16.5px] leading-[1.65] text-paper/70">
            Search the Ad Library for the exact phrase “aivideo.com” and about 480 ads come back. Your own seven are among them. Many of the rest come from one page called “AI video”, and the people who tapped those installed a different company's app. Tap through the chain.
          </p>
          <p className="mt-4 max-w-[470px] text-[14.5px] leading-[1.6] text-mute">If you hold the name as a mark, a Meta IP report on page 61570812870931 is a ten-minute job. I checked links only; nothing was installed.</p>
        </Reveal>
        <Reveal delay={0.08}>
          <ol className="relative">
            {CHAIN.map(([k, big, small], n) => (
              <li key={k} className="relative pl-12">
                {n < CHAIN.length - 1 && <span aria-hidden className="absolute left-[15px] top-10 h-[calc(100%-24px)] w-px bg-line" />}
                <button onClick={() => setI(n)} className="group w-full pb-9 text-left">
                  <span className={`absolute left-0 top-1 flex h-8 w-8 items-center justify-center rounded-full border text-[13px] font-medium transition ${i === n ? "border-hot bg-hot text-white" : "border-line text-mute group-hover:border-paper/40"}`}>{n + 1}</span>
                  <span className="block text-[13px] font-medium text-mute">{k}</span>
                  <span className={`kin mt-1.5 block text-[clamp(20px,2.2vw,28px)] leading-tight transition ${i === n ? "text-paper" : "text-paper/55"}`}>{big}</span>
                  <AnimatePresence initial={false}>
                    {i === n && (
                      <motion.span initial={{ height: 0, opacity: 0, filter: "blur(4px)" }} animate={{ height: "auto", opacity: 1, filter: "blur(0px)" }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.45, ease: easeOut }}
                        className="block overflow-hidden text-[15.5px] leading-[1.6] text-paper/75"><span className="block pt-2">{small}</span></motion.span>
                    )}
                  </AnimatePresence>
                </button>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}

const PLAN = [
  ["Every long ad becomes six short ones.", "Same footage, one claim each: the offer, the $800k proof, the clone objection, the process. The long versions stay as retargeting for people who already watched ten seconds."],
  ["Test the first line, not the video.", "Same body, three hooks each. Your copy already has them: “I spent $800k on AI ads”, “50 ads from 2 hours”, “an AI clone loses people the second it feels fake”."],
  ["Judge on booked calls.", "Views flatter long ads. The page already sends people to a calendar, so the number that decides a cut's budget is cost per booked call."],
  ["Kill fast, feed the winners.", "Anything under the account's median hold rate after a fair spend gets cut. Winners get new hooks the following week, from the next two hours on camera."],
];

export function Plan() {
  return (
    <section id="plan" className="border-t border-line py-24 sm:py-32">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <Reveal>
          <p className="text-[13.5px] font-medium text-mute">How I'd run the next 14 days</p>
          <h2 className="kin mt-4 text-[clamp(36px,4.4vw,64px)] leading-[0.98]">Four rules, <span className="it font-normal tracking-normal text-paper/60">the same ones you sell.</span></h2>
        </Reveal>
        <ol className="mt-14 border-t border-line">
          {PLAN.map(([h, p], k) => (
            <Reveal key={h} delay={k * 0.05}>
              <li className="grid gap-3 border-b border-line py-8 md:grid-cols-[90px_1fr_1.1fr] md:gap-8">
                <span className="tnum font-mono text-[13px] text-hot">0{k + 1}</span>
                <h3 className="kin text-[clamp(22px,2.2vw,30px)] leading-[1.1]">{h}</h3>
                <p className="text-[16px] leading-[1.65] text-paper/70">{p}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Final() {
  return (
    <section id="final" className="grain relative overflow-hidden border-t border-line py-28 sm:py-40">
      <div aria-hidden className="pointer-events-none absolute -left-40 bottom-0 h-[520px] w-[520px] rounded-full bg-hot/10 blur-[120px]" />
      <div className="relative mx-auto max-w-[1280px] px-5 sm:px-8">
        <Reveal>
          <h2 className="kin text-[clamp(44px,7vw,112px)] leading-[0.94]">The six are yours. <span className="it font-normal tracking-normal text-hot">Free.</span></h2>
          <p className="mt-8 max-w-[600px] text-[17.5px] leading-[1.65] text-paper/75">
            I'm Dhruv Paleja. I run paid ads on Meta and Google, I've cut short-form video for two years, and I've built for the web for five (this page included). I can join immediately, remote. If the cuts are useful, run them. If you want this every week, let's talk.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <a href="mailto:chindhru@gmail.com?subject=AIVideo.com%20cuts" className="group inline-flex h-[52px] items-center justify-center gap-2 rounded-full bg-hot px-7 text-[15px] font-medium text-white transition hover:brightness-110">Email Dhruv <Arrow className="h-4 w-4 transition group-hover:translate-x-0.5" /></a>
            <a href="https://github.com/dhruvpaleja/aivideo-cuts" className="inline-flex h-[52px] items-center justify-center rounded-full border border-line px-7 text-[15px] font-medium transition hover:border-paper/40">Cut script on GitHub</a>
          </div>
          <p className="mt-20 max-w-[760px] text-[12.5px] leading-[1.7] text-mute">
            A concept by Dhruv Paleja, not affiliated with AIVideo.com. Footage is from AIVideo.com's own public ads in the Meta Ad Library, recut for this proposal. Ad Library figures checked 6 Dec 2026.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
