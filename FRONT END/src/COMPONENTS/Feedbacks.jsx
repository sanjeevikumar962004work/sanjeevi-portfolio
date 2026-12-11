import { clientFeedbacks } from '../data/feedbacks';

const Feedbacks = () => {
  const repeatedFeedbacks = [...clientFeedbacks, ...clientFeedbacks];

  return (
    <section id="feedbacks" className="feedbacks-section">
      <div className="feedbacks-header">
        <span className="section-eyebrow">CLIENT TESTIMONIALS</span>
        <h2 className="feedbacks-title">CUSTOMER FEEDBACKS</h2>
      </div>

      <div className="feedbacks-marquee">
        <div className="feedbacks-track">
          {repeatedFeedbacks.map((item, idx) => (
            <article key={`${item.id}-${idx}`} className="feedback-card">
              <div className="feedback-top">
                <div className="feedback-stars" aria-label={`${item.rating} out of 5 stars`}>
                  {'★'.repeat(item.rating)}
                </div>
                <span className="feedback-project-badge">{item.project}</span>
              </div>
              <p className="feedback-quote">&ldquo;{item.quote}&rdquo;</p>
              <div className="feedback-author">— {item.client}</div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Feedbacks;
