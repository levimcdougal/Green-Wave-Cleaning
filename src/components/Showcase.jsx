import { photos, reviews } from '../data/showcase'
import './Showcase.css'

export default function Showcase() {
  return (
    <>
      {photos.length > 0 && (
        <section className="showcase" aria-labelledby="work-title">
          <h2 className="section-title" id="work-title">Recent cleaning projects</h2>
          <div className="showcase-grid">
            {photos.map(({ src, alt, caption }) => (
              <figure key={src}>
                <a href={src}><img src={src} alt={alt} loading="lazy" /></a>
                <figcaption>{caption}</figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}
      <section className="showcase" aria-labelledby="reviews-title">
        <h2 className="section-title" id="reviews-title">Client reviews</h2>
        {reviews.length > 0 && (
          <div className="showcase-grid review-grid">
            {reviews.map(({ author, text, source, rating, excerpt }) => (
              <figure key={source + author}>
                {rating && (
                  <span className="review-stars" role="img" aria-label={rating + ' out of 5 stars'}>
                    {'★'.repeat(rating)}
                  </span>
                )}
                <blockquote>“{text}”</blockquote>
                <figcaption>{author} · {source}{excerpt && ' (excerpt)'}</figcaption>
              </figure>
            ))}
          </div>
        )}
        <div className="review-profiles">
          <a href="https://share.google/KLWQYRQakHEsMYKxz">View GreenWave on Google ↗</a>
          <a href="https://www.facebook.com/p/GreenWave-Cleaning-LLC-61589153135907/">View GreenWave on Facebook ↗</a>
        </div>
      </section>
    </>
  )
}
