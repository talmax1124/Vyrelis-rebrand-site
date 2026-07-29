export const dynamic = "force-dynamic";

export default function Home() {
  return <main className="transition-page">
    <header><p className="old-name">Creative Duo</p><p className="status"><i /> Brand transition</p></header>
    <section className="message">
      <p className="eyebrow">A new chapter</p>
      <h1>Creative Duo<br />is now <span>Vyrelis.</span></h1>
      <p className="intro">Same people. Same creative drive. A new name that better reflects where we&apos;re headed—and the work we&apos;re ready to make.</p>
      <a className="primary" href="https://vyrelis.com">Visit Vyrelis <b>↗</b></a>
      <p className="redirect">Our new home is <a href="https://vyrelis.com">vyrelis.com</a></p>
      <div className="transition-map" aria-label="Creative Duo becomes Vyrelis"><div><span>Then</span><strong>Creative Duo</strong></div><i>→</i><div><span>Now</span><strong>Vyrelis</strong></div><p>Same people. New possibilities.</p></div>
    </section>
    <aside className="brand-panel" aria-label="Vyrelis brand"><div className="panel-image" /><div className="panel-caption"><p>Previously Creative Duo</p><p>Est. 2020</p></div></aside>
    <footer><p>Thank you for being part of the journey.</p><a href="https://vyrelis.com">vyrelis.com <span>↗</span></a></footer>
  </main>;
}
