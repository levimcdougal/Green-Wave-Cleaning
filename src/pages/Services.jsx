import { Link } from 'react-router-dom'
import { hoursPolicy, propertyConditionPolicy, travelPolicy } from '../data/policies'
import { services, residential, mothersHelper } from '../data/services'
import sprayImg from '../assets/spray.png'
import './Services.css'

export default function Services() {
  return (
    <main style={{ paddingTop: 72 }}>
      <section className="svc-header">
        <div className="section-inner">
          <span className="section-label" style={{ color: 'rgba(255,255,255,0.75)' }}>What We Offer</span>
          <h1 className="svc-header-title">Cleaning Services</h1>
          <p className="svc-header-sub">
            Serving businesses, builders, and property managers across Delaware, Franklin, Union, and Marion counties.
          </p>
        </div>
      </section>

      <section className="svc-section" aria-label="Available cleaning services">
        <div className="section-inner">
          <h2 className="section-title svc-heading">Our Services</h2>
          <div className="svc-grid">
            {services.map(({ title, description, image }, index) => (
              <article className={index === 0 ? 'svc-card svc-card-featured' : 'svc-card'} key={title}>
                <div className="svc-ico">
                  <img src={image} alt="" className="svc-ico-img" />
                </div>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>

          <div className="svc-additional">
            <h3>{residential.title}</h3>
            <p>{residential.description}</p>
          </div>
          <div className="svc-additional">
            <h3>{mothersHelper.title}</h3>
            <p>{mothersHelper.description}</p>
          </div>

          <div className="svc-details">
            <details>
              <summary>Vacant property requirements</summary>
              <p>{propertyConditionPolicy}</p>
            </details>
            <details>
              <summary>Hours, travel, and vendor documents</summary>
              <p>{hoursPolicy}</p>
              <p>{travelPolicy}</p>
              <p>A Certificate of Insurance and W-9 are available for vendor onboarding.</p>
            </details>
          </div>
        </div>
      </section>

      <section className="svc-cta">
        <div className="section-inner">
          <h2 className="svc-cta-title">Tell us about your property</h2>
          <p className="svc-cta-sub">Columbus · Delaware, Franklin, Marion &amp; Union Counties</p>
          <Link to="/request-a-quote" className="btn-primary svc-cta-btn">
            Request a Walkthrough or Quote <img src={sprayImg} alt="" className="btn-leaf-img" />
          </Link>
        </div>
      </section>
    </main>
  )
}
