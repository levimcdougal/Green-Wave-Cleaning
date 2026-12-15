import QuoteForm from '../components/QuoteForm'
import { petPolicy, hoursPolicy, travelPolicy, serviceArea, propertyConditionPolicy } from '../data/policies'
import { Phone, Mail, Clock } from '../components/Svgs'
import apartImg from '../assets/apart.png'
import ScrollReveal from '../components/ScrollReveal'
import '../styles/animations.css'
import './QuoteRequest.css'

const faqs = [
  { q: 'What condition is required for property turnovers?', a: propertyConditionPolicy },
  { q: 'What is your pet policy?', a: petPolicy },
  {
    q: 'How do I get a quote?',
    a: 'Use the form above or call, text, or email us to request a walkthrough or quote. Include your property size, condition, and the type of cleaning you need. An initial deep clean is required before recurring residential service.',
  },
  {
    q: 'What products do you use?',
    a: 'Eco-friendly products and hospital-grade disinfectants are available on request. We can discuss which options suit your facility.',
  },
  {
    q: 'Do clients need to be home during the cleaning?',
    a: 'Not at all! Many clients provide access and go about their day. We just need a way to get in and out safely.',
  },
  {
    q: 'What services do you offer?',
    a: 'We provide commercial janitorial and office maintenance, commercial suite turnovers, new construction touch-ups, and vacant residential and rental turnovers. Mother’s Helper and select occupied residential services are available by request.',
  },
  {
    q: 'What are your hours and after-hours availability?',
    a: hoursPolicy,
  },
  {
    q: 'How long does a cleaning take?',
    a: 'Cleaning times depend on the scope, size, and condition of the property. We can discuss timing when we provide your quote.',
  },
  {
    q: 'What areas do you serve?',
    a: `${travelPolicy} Communities served include ${serviceArea.join(', ')}.`,
  },
  {
    q: 'What payment methods do you accept?',
    a: 'Booking deposits are processed through Stripe. We accept Stripe or Venmo for the remaining balance. We do not accept personal checks.',
  },
  {
    q: 'Do you require a deposit, and what is your cancellation policy?',
    a: 'A 50% deposit is required to reserve every appointment, processed securely through Stripe. Cancellations more than 48 hours before your appointment receive a full deposit refund. Cancellations between 24 and 48 hours before your appointment result in 50% of your deposit being retained. Cancellations within 24 hours — including same-day — result in the entire deposit being retained. If our team arrives and is unable to access the property or the appointment cannot be completed due to a client-related circumstance, you are responsible for 100% of the total scheduled service price. Rescheduling requests made within 48 hours of your appointment are treated as cancellations. See our Terms of Service for full details.',
  },
]

const contactEmail = 'greenwavecleanllc@gmail.com'

export default function QuoteRequest() {
  return (
    <main style={{ paddingTop: 72 }}>
      <section className="book-header">
        <div className="book-inner">
          <h1 className="book-header-title">Request an On Site Assessment or Quote</h1>
          <p className="book-header-sub">Tell us about your space and we’ll follow up to discuss your cleaning needs. Fields marked * are required.</p>
        </div>
      </section>

      <section className="book-section book-contact-section" id="request-a-quote" aria-label="Contact GreenWave Cleaning">
        <div className="book-inner">
          <QuoteForm />
          <div className="contact-cards">
            <a href="tel:614-671-6041" className="contact-card contact-card-primary">
              <div className="contact-card-ico"><Phone size={22} /></div>
              <div className="contact-card-text">
                <span className="contact-card-label">Call</span>
                <span className="contact-card-value">614-671-6041</span>
              </div>
              <span className="contact-card-arrow">→</span>
            </a>
            <a href="sms:+16146716041" className="contact-card">
              <div className="contact-card-ico"><Phone size={22} /></div>
              <div className="contact-card-text">
                <span className="contact-card-label">Text</span>
                <span className="contact-card-value">614-671-6041</span>
              </div>
              <span className="contact-card-arrow">→</span>
            </a>
            <a href={`mailto:${contactEmail}`} className="contact-card contact-card-email">
              <div className="contact-card-ico"><Mail size={20} /></div>
              <div className="contact-card-text">
                <span className="contact-card-label">Send an Email</span>
                <span className="contact-card-value">{contactEmail}</span>
              </div>
              <span className="contact-card-arrow">→</span>
            </a>
          </div>
        </div>
      </section>

      {/* ── Hours & Availability ── */}
      <section className="book-section book-hours-section">
        <div className="book-inner">
          <ScrollReveal>
            <span className="section-label">When We Work</span>
            <h2 className="book-section-title">Hours &amp; Availability</h2>
            <p className="book-section-sub">{hoursPolicy}</p>
          </ScrollReveal>

          <div className="hours-cards">
            <ScrollReveal delay={100}>
              <div className="hours-card">
                <div className="hours-card-ico"><Clock size={22} /></div>
                <div className="hours-card-text">
                  <span className="hours-card-label">Monday – Friday</span>
                  <span className="hours-card-value">8:00 AM – 5:00 PM</span>
                  <span className="hours-card-days">Regular operating hours</span>
                </div>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={150}>
              <div className="hours-card">
                <div className="hours-card-ico"><Clock size={22} /></div>
                <div className="hours-card-text">
                  <span className="hours-card-label">Saturday</span>
                  <span className="hours-card-value">12:00 PM – 6:00 PM</span>
                  <span className="hours-card-days">Regular operating hours</span>
                </div>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={200}>
              <div className="hours-card">
                <div className="hours-card-ico"><img src={apartImg} alt="" className="hours-card-img" /></div>
                <div className="hours-card-text">
                  <span className="hours-card-label">Sunday</span>
                  <span className="hours-card-value">Closed</span>
                  <span className="hours-card-days">Sunday & after-hours cleanings: +15%, subject to availability</span>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ── Section 3: FAQ ── */}
      <section className="book-section book-faq-section">
        <div className="book-inner">
          <span className="section-label">Common Questions</span>
          <h2 className="book-section-title">Frequently Asked Questions</h2>

          <div className="faq-list">
            {faqs.map(({ q, a }) => (
              <details className="faq-item" key={q}>
                <summary className="faq-question">{q}</summary>
                <p className="faq-answer">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

    </main>
  )
}
