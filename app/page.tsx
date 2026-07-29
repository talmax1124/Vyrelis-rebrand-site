export default function Home() {
  return (
    <main>
      <section className="hero" id="top">
        <div className="brand-art" aria-hidden="true" />
        <header className="nav">
          <a className="mini-logo" href="#top" aria-label="Vyrelis home"><span>V</span>VYRELIS</a>
          <a className="visit" href="https://vyrelis.com">Visit the new site <b>↗</b></a>
        </header>
        <div className="hero-copy">
          <p className="overline">Creative Duo / 2026 →</p>
          <h1>Creative Duo<br />is now <strong>Vyrelis.</strong></h1>
          <p className="subline">A new name for a sharper creative point of view.</p>
        </div>
        <a className="scroll" href="#about"><i /> Scroll to enter</a>
      </section>

      <section className="about" id="about">
        <p className="section-label">01 / A new signal</p>
        <div className="about-layout">
          <h2>Built for brands<br />in <em>motion.</em></h2>
          <div className="about-text"><p>Vyrelis brings together strategy, identity and digital experience to help ambitious brands move with clarity.</p><a href="https://vyrelis.com">Explore Vyrelis <b>↗</b></a></div>
        </div>
        <div className="line-orbit" aria-hidden="true"><span /><span /><span /></div>
      </section>

      <section className="destination">
        <div className="destination-copy"><p className="section-label">02 / The destination</p><h2>The future<br />has a <em>new name.</em></h2><a className="enter" href="https://vyrelis.com">Enter vyrelis.com <span>→</span></a></div>
      </section>

      <footer><a className="mini-logo" href="#top"><span>V</span>VYRELIS</a><p>Previously known as Creative Duo</p><p>© {new Date().getFullYear()}</p></footer>
    </main>
  );
}
