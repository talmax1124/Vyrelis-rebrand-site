"use client";

import { useEffect, useRef } from "react";

export default function Home() {
  const sceneRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const scene = sceneRef.current;
    if (!scene) return;
    const move = (e: PointerEvent) => {
      const x = (e.clientX / window.innerWidth - .5) * 18;
      const y = (e.clientY / window.innerHeight - .5) * 14;
      scene.style.setProperty("--rx", `${-y}deg`);
      scene.style.setProperty("--ry", `${x}deg`);
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, []);

  return <main ref={sceneRef}>
    <nav className="nav"><a className="brand" href="#top"><b>V</b>Virelis</a><a className="nav-link" href="https://virelis.com">Visit Virelis <span>↗</span></a></nav>
    <section className="hero" id="top">
      <div className="micro"><i /> A new name. A clearer signal.</div>
      <div className="spheres" aria-hidden="true"><div className="sphere one" /><div className="sphere two" /><div className="sphere three" /><div className="ring" /></div>
      <h1><span>Creative Duo</span><br />is now <em>Virelis.</em></h1>
      <div className="hero-bottom"><p>Previously known as Creative Duo.<br />Now built for what&apos;s next.</p><a className="button" href="https://virelis.com">Discover Virelis <b>→</b></a></div>
    </section>
    <section className="statement"><p className="micro"><i /> The next chapter</p><h2>Ideas with<br /><em>gravity.</em></h2><p className="statement-copy">Virelis is the new home for ambitious thinking, expressive design, and brands in motion.</p><div className="marquee"><span>STRATEGY · IDENTITY · DIGITAL · EXPERIENCE · </span><span>STRATEGY · IDENTITY · DIGITAL · EXPERIENCE · </span></div></section>
    <section className="arrival"><div className="arrival-orb" /><p className="micro"><i /> Come with us</p><h2>Same spirit.<br /><em>New orbit.</em></h2><a className="big-link" href="https://virelis.com">virelis.com <span>↗</span></a></section>
    <footer><a className="brand" href="#top"><b>V</b>Virelis</a><span>Previously Creative Duo</span><span>© {new Date().getFullYear()}</span></footer>
  </main>;
}
