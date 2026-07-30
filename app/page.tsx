import FaqSection from "./FaqSection";
import {
  IconArrowDown,
  IconArrowRight,
  IconExternal,
  IconGlobe,
  IconGrowth,
  IconHandshake,
  IconHeart,
  IconShield,
  IconTarget,
  IconUsers,
  IconZap,
  LogoMark,
} from "./icons";

export const dynamic = "force-dynamic";

const reasons = [
  {
    title: "Clarity",
    body: "A clearer name for the work and ideas we put into the world.",
    Icon: IconTarget,
  },
  {
    title: "Growth",
    body: "A new identity that reflects where we are and where we are headed.",
    Icon: IconGrowth,
  },
  {
    title: "Energy",
    body: "A sharper, more modern expression for everything we create.",
    Icon: IconZap,
  },
  {
    title: "Vision",
    body: "The same commitment — now with a broader view of what is possible.",
    Icon: IconGlobe,
  },
];

const same = [
  {
    title: "Same mission",
    body: "Helping ambitious brands move forward with confidence.",
    Icon: IconShield,
  },
  {
    title: "Same team",
    body: "The people and creative partnership you know and trust.",
    Icon: IconUsers,
  },
  {
    title: "Same values",
    body: "Curiosity, clarity, and care in every detail.",
    Icon: IconHeart,
  },
  {
    title: "Same commitment",
    body: "We are here for the long haul — ready for what comes next.",
    Icon: IconHandshake,
  },
];

const changes = [
  {
    title: "New visual identity",
    body: "A brighter, more focused look that reflects Vyrelis.",
    mark: "V",
    tone: 0,
  },
  {
    title: "A clearer digital home",
    body: "A streamlined experience for finding our work and connecting with us.",
    mark: "✦",
    tone: 1,
  },
  {
    title: "More ways forward",
    body: "New ideas, products, and creative possibilities ahead.",
    mark: "◆",
    tone: 2,
  },
  {
    title: "Refreshed voice",
    body: "A more direct way to tell our story and share what we believe.",
    mark: "↗",
    tone: 3,
  },
];

const journey = [
  { year: "2019", title: "Creative Duo begins", body: "Our first ideas take shape." },
  { year: "2020", title: "Established", body: "A creative partnership built to grow." },
  { year: "2024", title: "New possibilities", body: "A broader vision comes into focus." },
  { year: "Now", title: "Vyrelis", body: "The same creative drive. A new name.", active: true },
];

export default function Home() {
  return (
    <main className="page">
      <div className="ambient" aria-hidden>
        <span className="orb orb-a" />
        <span className="orb orb-b" />
        <span className="orb orb-c" />
      </div>

      <header className="nav">
        <a className="logo" href="#top">
          <span className="logo-mark">
            <LogoMark />
          </span>
          <span>Vyrelis</span>
        </a>
        <nav>
          <a href="#why">Rebrand</a>
          <a href="#same">Foundation</a>
          <a href="#new">What&apos;s new</a>
          <a href="#journey">Journey</a>
          <a href="#faq">FAQ</a>
        </nav>
        <a className="btn btn-primary nav-cta" href="https://vyrelis.com">
          Visit site
          <IconExternal className="btn-ico" />
        </a>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow">
            <span className="pulse" />
            New chapter · Same creative drive
          </p>
          <h1>
            Creative Duo
            <br />
            is now <em>Vyrelis</em>
          </h1>
          <p className="lede">
            We have evolved our name and identity to better reflect who we are
            today, where we are headed tomorrow, and the work we are here to
            make.
          </p>
          <div className="actions">
            <a className="btn btn-primary" href="https://vyrelis.com">
              Explore the new brand
              <IconArrowRight className="btn-ico" />
            </a>
            <a className="btn btn-ghost" href="#why">
              See what changed
              <IconArrowDown className="btn-ico" />
            </a>
          </div>
        </div>

        <div className="brand-stage" aria-hidden>
          <div className="stage-glow" />
          <div className="brand-shift">
            <div className="card old-card">
              <span className="card-label">Before</span>
              <strong>
                Creative
                <br />
                Duo
              </strong>
            </div>
            <div className="shift-arrow">
              <IconArrowRight />
            </div>
            <div className="card new-card">
              <span className="card-label">Now</span>
              <div className="new-mark">
                <LogoMark />
              </div>
              <strong>Vyrelis</strong>
            </div>
          </div>
        </div>
      </section>

      <section className="section why" id="why">
        <div className="section-head">
          <p className="eyebrow">Why we rebranded</p>
          <h2>
            A new name for our next era of <span>impact</span>
          </h2>
        </div>
        <div className="reason-grid">
          {reasons.map((r) => (
            <article key={r.title} className="glass-card">
              <div className="icon-chip">
                <r.Icon />
              </div>
              <h3>{r.title}</h3>
              <p>{r.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="same" id="same">
        <div className="same-inner">
          <div className="section-head light">
            <p className="eyebrow">What stays the same</p>
            <h2>Our foundation hasn&apos;t changed.</h2>
            <p className="lead">
              Our values, our people, and our promise to you remain the same.
            </p>
          </div>
          <div className="same-grid">
            {same.map((s) => (
              <article key={s.title}>
                <div className="icon-chip dark">
                  <s.Icon />
                </div>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section new" id="new">
        <div className="section-head">
          <p className="eyebrow">What&apos;s new</p>
          <h2>
            A refreshed identity. An elevated <span>experience</span>
          </h2>
        </div>
        <div className="bento">
          {changes.map((c, i) => (
            <article key={c.title} className={`bento-item bento-${i}`}>
              <div className={`thumb thumb-${c.tone}`}>
                <span>{c.mark}</span>
                <div className="thumb-shine" />
              </div>
              <div className="bento-body">
                <h3>{c.title}</h3>
                <p>{c.body}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section journey" id="journey">
        <div className="section-head">
          <p className="eyebrow">Our journey</p>
          <h2>
            From Creative Duo to <span>Vyrelis</span>
          </h2>
        </div>
        <div className="timeline">
          {journey.map((j) => (
            <article key={j.year} className={j.active ? "active" : undefined}>
              <span className="dot" />
              <i>{j.year}</i>
              <b>{j.title}</b>
              <p>{j.body}</p>
            </article>
          ))}
        </div>
      </section>

      <FaqSection />

      <section className="cta">
        <div className="cta-inner">
          <div className="cta-mark">
            <LogoMark />
          </div>
          <div>
            <h2>
              The future is bright.
              <br />
              Let&apos;s build it — together.
            </h2>
            <p>
              We are excited for what is ahead and grateful to have you with us.
            </p>
          </div>
          <a className="btn btn-light" href="https://vyrelis.com">
            Explore Vyrelis
            <IconArrowRight className="btn-ico" />
          </a>
        </div>
      </section>

      <footer>
        <div className="footer-brand">
          <div className="logo">
            <span className="logo-mark">
              <LogoMark />
            </span>
            <span>Vyrelis</span>
          </div>
          <p>Previously known as Creative Duo</p>
        </div>
        <div className="footer-links">
          <a href="#why">Why we changed</a>
          <a href="#same">What stays the same</a>
          <a href="#new">What&apos;s new</a>
          <a href="#faq">FAQ</a>
        </div>
        <div className="footer-cta">
          <a href="https://vyrelis.com">
            vyrelis.com
            <IconExternal className="btn-ico" />
          </a>
        </div>
        <small>© {new Date().getFullYear()} Vyrelis. All rights reserved.</small>
      </footer>
    </main>
  );
}
