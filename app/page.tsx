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
    <nav className="nav"><a className="brand" href="#top"><b>V</b>Vyrelis</a><a className="nav-link" href="https://vyrelis.com">Visit Vyrelis <span>↗</span></a></nav>
    <section className="hero" id="top">
      <div className="micro"><i /> A new name. A clearer signal.</div>
      <div className="light-field" aria-hidden="true"><div className="star-grid" /><div className="arc arc-a" /><div className="arc arc-b" /><div className="arc arc-c" /><div className="flare" /></div>
      <div className="hero-title"><p>Creative Duo is now</p><h1>Vyrelis.</h1><span>Strategy · Design · Digital</span></div>
      <div className="hero-bottom"><p>Previously known as Creative Duo.<br />Now built for what&apos;s next.</p><a className="button" href="https://vyrelis.com">Discover Vyrelis <b>→</b></a></div>
    </section>
    <section className="statement"><p className="micro"><i /> The next chapter</p><h2>Ideas with<br /><em>momentum.</em></h2><p className="statement-copy">Vyrelis is the new home for ambitious thinking, expressive design, and brands in motion.</p><div className="marquee"><span>STRATEGY · IDENTITY · DIGITAL · EXPERIENCE · </span><span>STRATEGY · IDENTITY · DIGITAL · EXPERIENCE · </span></div></section>
    <section className="arrival"><div className="arrival-orb" /><p className="micro"><i /> Come with us</p><h2>Same spirit.<br /><em>New orbit.</em></h2><a className="big-link" href="https://vyrelis.com">vyrelis.com <span>↗</span></a></section>
    <footer><a className="brand" href="#top"><b>V</b>Vyrelis</a><span>Previously Creative Duo</span><span>© {new Date().getFullYear()}</span></footer>
  </main>;
}
