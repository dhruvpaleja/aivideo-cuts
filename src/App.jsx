import { useState } from "react";
import { SmoothScroll } from "./motion.jsx";
import Hero from "./Hero.jsx";
import { Strip, Nav, Marquee, Live, Watch, Name, Plan, Final } from "./Sections.jsx";

export default function App() {
  const [sel, setSel] = useState(0);
  const pick = (k) => {
    setSel(k);
    const el = document.querySelector("#watch");
    if (window.__lenis && el) window.__lenis.scrollTo(el, { offset: -70 }); else el?.scrollIntoView({ behavior: "smooth" });
  };
  return (
    <>
      <SmoothScroll />
      <Strip />
      <Nav />
      <main className="pt-8">
        <Hero onPick={pick} />
        <Marquee />
        <Live />
        <Watch sel={sel} setSel={setSel} />
        <Name />
        <Plan />
        <Final />
      </main>
    </>
  );
}
