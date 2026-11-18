import { Link } from 'react-router-dom'
import ScrollReveal from '../components/ScrollReveal'
import logoImg from '../assets/logo.png'
import sprayImg from '../assets/spray.png'
import '../styles/animations.css'
import './Home.css'

export default function Home() {
  return (
    <main>

      {/* ── Hero ── */}
      <section className="home-hero">
        <div className="home-hero-inner">
          <div className="hero-copy">
            <ScrollReveal delay={0}><h1 className="hero-title">GreenWave Cleaning</h1></ScrollReveal>
            <ScrollReveal delay={100}><p className="hero-tagline">
              Residential cleaning, property turnovers &amp; small commercial spaces
            </p></ScrollReveal>
            <ScrollReveal delay={200}><p className="hero-desc">
              Providing professional cleaning services across Columbus and Franklin, Delaware, Union, and Marion counties. We specialize in residential cleanings, property turnovers, and commercial spaces, delivering spotless results to get your space ready.
            </p></ScrollReveal>
            <ScrollReveal delay={300}><div className="hero-btns">
              <Link to="/book"     className="btn-primary">Get a Free Quote</Link>
              <Link to="/services" className="btn-outline">View Services</Link>
            </div></ScrollReveal>
          </div>

          {/* Hero logo panel */}
          <div className="hero-art">
            <div className="art-circle" />
            <img src={logoImg} alt="GreenWave Cleaning" className="hero-logo-img" />
          </div>
        </div>
      </section>

      <section className="holiday-special" aria-labelledby="holiday-title">
        <div className="section-inner holiday-inner">
          <div className="holiday-copy">
            <span className="section-label">Holiday Booking Special</span>
            <h2 id="holiday-title" className="section-title">A fresh home for the holidays.<br />Save up to $50.</h2>
            <p>Spend more time enjoying the season and let us handle the cleaning. Available for residential cleanings scheduled and completed November 1, 2026 – February 1, 2027.</p>
            <Link to="/book" className="btn-primary">Get Your Holiday Quote →</Link>
          </div>
          <div className="holiday-details">
            <div className="holiday-offers">
              <div className="holiday-offer">
                <strong>$25 off</strong>
                <p>Your initial premier deep clean with a <b>monthly maintenance plan</b>, or a one-time clean of <b>$150 or more</b>.</p>
              </div>
              <div className="holiday-offer">
                <strong>$50 off</strong>
                <p>Your initial premier deep clean with a <b>weekly or bi-weekly maintenance plan</b>, or a standalone clean of <b>$300 or more</b>.</p>
              </div>
            </div>
            <p className="holiday-terms">Residential bookings only. One-time cleaning minimums apply before discounts. Homes must be free of uncontained clutter before arrival.</p>
          </div>
        </div>
      </section>

      {/* ── Services preview ── */}
      <section className="home-services-preview">
        <div className="section-inner">
          <ScrollReveal>
            <span className="section-label" style={{ color: 'var(--green)' }}>What We Offer</span>
            <h2 className="section-title" style={{ color: 'var(--navy)' }}>Our Services</h2>
            <p className="section-sub">Residential cleaning, property turnovers, small commercial spaces, hourly, and deep cleaning</p>
          </ScrollReveal>

          <div className="preview-cards">
            {[
              { label: 'Commercial & Turnover Cleaning' },
              { label: 'Recurring Residential Cleaning' },
              { label: 'Hourly Cleaning' },
              { label: 'Deep Cleaning' },
            ].map(s => (
              <div key={s.label} className="preview-chip">
                {s.label}
              </div>
            ))}
          </div>

          <Link to="/services" className="btn-primary" style={{ display: 'inline-block', marginTop: '2.5rem' }}>
            See All Services &amp; Rates →
          </Link>
          <p><Link to="/services#maintenance-guide">Read the Recurring Maintenance Cleaning Service Guide →</Link></p>
        </div>
      </section>

      {/* ── CTA banner ── */}
      <section className="home-cta">
        <div className="home-cta-inner">
          <span className="section-label" style={{ color: 'rgba(255,255,255,0.75)' }}>Ready to get started?</span>
          <h2 className="home-cta-title">Book your professional cleaning today</h2>
          <p className="home-cta-sub">Affordable rates · Premium products · Columbus, Franklin County, Delaware &amp; Delaware County, Union County &amp; Marion County</p>
          <Link to="/book" className="btn-primary home-cta-btn">
            Book Now <img src={sprayImg} alt="" className="btn-leaf-img" />
          </Link>
        </div>
      </section>

    </main>
  )
}
