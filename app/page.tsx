export const dynamic = "force-dynamic";

export default function Home() {
  return <main className="rebrand">
    <header className="topbar"><p>Vyrelis</p><p>Est. 2020</p><a href="https://vyrelis.com">vyrelis.com <b>↗</b></a></header>
    <section className="stage">
      <div className="grid-lines" aria-hidden="true" />
      <div className="copy"><p className="kicker">A new chapter</p><h1><span>Creative Duo</span><strong>is now</strong><em>Vyrelis.</em></h1><p className="statement">Same team. Same purpose. A more focused identity for the ideas, products, and partnerships ahead.</p><a className="launch" href="https://vyrelis.com">Explore Vyrelis <i>→</i></a></div>
      <div className="visual"><div className="visual-image" /><div className="visual-frame" /><span className="visual-count">01 / 01</span></div>
    </section>
    <footer><p>Thank you for growing with us.</p><p>© 2020</p></footer>
  </main>;
}
