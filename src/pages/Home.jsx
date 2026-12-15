import Credentials from '../components/Credentials'
import Showcase from '../components/Showcase'
import { Link } from 'react-router-dom'
import { services, residential } from '../data/services'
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
            <ScrollReveal><p className="hero-title">GreenWave Cleaning</p></ScrollReveal>
            <ScrollReveal delay={80}><h1 className="hero-tagline">Commercial Janitorial, Office Maintenance, and Vacant Property Turnovers in Central Ohio</h1></ScrollReveal>
            <ScrollReveal delay={100}><p className="hero-desc">
              Reliable, insured cleaning solutions for offices, retail spaces, medical suites, new construction builds, and vacant property turnovers across Delaware, Franklin, Union, and Marion counties.
            </p></ScrollReveal>
            <ScrollReveal delay={200}><div className="hero-btns">
              <Link to="/request-a-quote" className="btn-primary">Request a Walkthrough or Quote</Link>
              <Link to="/services" className="btn-outline">View Our Services</Link>
            </div></ScrollReveal>
          </div>

          {/* Hero logo panel */}
          <div className="hero-art">
            <div className="art-circle" />
            <img src={logoImg} alt="GreenWave Cleaning" className="hero-logo-img" />
          </div>
        </div>
      </section>

      <Credentials />

      {/* ── Services preview ── */}
      <section className="home-services-preview">
        <div className="section-inner">
          <ScrollReveal>
            <span className="section-label" style={{ color: 'var(--green)' }}>What We Offer</span>
            <h2 className="section-title" style={{ color: 'var(--navy)' }}>Our Services</h2>
          </ScrollReveal>

          <div className="preview-cards">
            {services.map(({ title }) => (
              <div key={title} className="preview-chip">{title}</div>
            ))}
          </div>

          <Link to="/services" className="btn-primary" style={{ display: 'inline-block', marginTop: '2.5rem' }}>
            See All Services →
          </Link>
          <p>{residential.description} Mother’s Helper is also available by request.</p>
        </div>
      </section>

      <Showcase />

      {/* ── CTA banner ── */}
      <section className="home-cta">
        <div className="home-cta-inner">
          <span className="section-label" style={{ color: 'rgba(255,255,255,0.75)' }}>Ready to get started?</span>
          <h2 className="home-cta-title">Tell us about your property</h2>
          <p className="home-cta-sub">Premium products · Columbus, Franklin County, Delaware &amp; Delaware County, Union County &amp; Marion County</p>
          <Link to="/request-a-quote" className="btn-primary home-cta-btn">
            Request a Walkthrough or Quote <img src={sprayImg} alt="" className="btn-leaf-img" />
          </Link>
        </div>
      </section>

    </main>
  )
}
