const services = ["Brand strategy", "Visual identity", "Digital experiences", "Campaign systems"];

export default function Home() {
  return <main>
    <header className="nav"><a href="#top" className="wordmark"><span>V</span>VYRELIS</a><nav><a href="#work">Work</a><a href="#services">Services</a><a href="#contact">Contact</a></nav><a className="nav-cta" href="https://vyrelis.com">Let&apos;s talk <b>↗</b></a></header>
    <section className="hero" id="top">
      <p className="eyebrow">Independent creative partner / 2026</p>
      <div className="hero-grid"><h1>Brands with<br /><i>a reason</i><br />to move.</h1><div className="hero-visual"><div className="brand-image" /><p>Creative Duo is now Vyrelis.</p><span>01 — 01</span></div></div>
      <div className="hero-foot"><p>We turn sharp thinking into identities, experiences and campaigns that carry real momentum.</p><a href="#work">Scroll to explore <b>↓</b></a></div>
    </section>
    <section className="intro"><p className="eyebrow">What we make</p><h2>Clarity that gets<br />people <i>moving.</i></h2><p className="intro-copy">Vyrelis is a creative agency for brands ready to step forward. We connect the strategic with the visual, so every expression feels unmistakably yours.</p></section>
    <section className="work" id="work"><div className="section-top"><p className="eyebrow">Selected signals</p><p>(01—03)</p></div><div className="work-grid"><article className="project project-blue"><div><p>Identity system</p><h3>Future<br />in focus.</h3></div><span>01</span></article><article className="project project-dark"><div><p>Digital platform</p><h3>Made to<br /><i>matter.</i></h3></div><span>02</span></article><article className="project project-portrait"><div><p>Campaign direction</p><h3>Beyond<br />the launch.</h3></div><span>03</span></article></div></section>
    <section className="services" id="services"><div><p className="eyebrow">Capabilities</p><h2>One clear<br />creative <i>system.</i></h2></div><ol>{services.map((service,index)=><li key={service}><span>0{index+1}</span>{service}<b>↗</b></li>)}</ol></section>
    <section className="contact" id="contact"><p className="eyebrow">Start something real</p><h2>New name.<br /><i>Same ambition.</i></h2><a href="https://vyrelis.com">Visit vyrelis.com <span>↗</span></a></section>
    <footer><a href="#top" className="wordmark"><span>V</span>VYRELIS</a><p>Previously Creative Duo</p><p>© {new Date().getFullYear()} Vyrelis</p></footer>
  </main>;
}
