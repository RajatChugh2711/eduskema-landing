import { approachIntro, approachItems } from '../../data/approach';
import ApproachCard from './ApproachCard';
import './Approach.scss';

export default function Approach() {
  return (
    <section id="about" className="approach section-full">
      <div className="container">
        <div className="row g-5 align-items-start">
          <div className="col-lg-6 approach__intro">
            <span className="approach__bar" aria-hidden="true" />
            <h2 className="approach__title">{approachIntro.title}</h2>
            <p className="muted approach__lead">{approachIntro.description}</p>

            <a href="#learn-more" className="approach__learn">
              Learn More
              <span className="approach__arrow" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none">
                  <path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </a>
          </div>

          <div className="col-lg-6 approach__cards">
            <div className="row g-4">
              {approachItems.map((item) => (
                <div key={item.id} className="col-sm-6">
                  <ApproachCard {...item} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
