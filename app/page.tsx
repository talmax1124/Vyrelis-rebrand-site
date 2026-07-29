export const dynamic = "force-dynamic";

export default function Home() {
  return <main className="welcome">
    <header className="welcome-nav"><a href="#top" className="vyrelis-mark">VYRELIS</a><a href="https://vyrelis.com">Visit vyrelis.com <span>↗</span></a></header>
    <section className="welcome-main" id="top">
      <div className="welcome-copy"><p className="eyebrow">A new chapter</p><h1>Creative Duo<br />is now <b>Vyrelis.</b></h1><p>We&apos;ve evolved our name and identity. The team, care and creative ambition you know are all still here—now with a clearer home for what&apos;s next.</p><a className="welcome-cta" href="https://vyrelis.com">Visit Vyrelis <span>→</span></a><small>Established 2020</small></div>
      <div className="welcome-art"><div className="art-image" /><div className="art-shine" /><p>Same spirit. New name.</p></div>
    </section>
    <footer><p>Previously known as Creative Duo</p><p>© 2020 Vyrelis</p></footer>
  </main>;
}
