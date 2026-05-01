import { teachers } from '../../data/teachers';
import TeacherCard from '../TeacherCard/TeacherCard';
import useCarousel from '../../hooks/useCarousel';
import './QualityEducation.scss';

export default function QualityEducation() {
  const { index, perPage, maxIndex, next, prev, goTo } = useCarousel(teachers.length);

  const slideWidth = 100 / perPage;
  const offset = index * slideWidth;
  const totalPages = maxIndex + 1;

  return (
    <section id="teachers" className="quality section-full">
      <div className="container">
        <div className="quality__header">
          <p className="eyebrow">Team</p>
          <h2 className="quality__title">Get Quality Education</h2>
          <p className="muted quality__lead">
            Problems trying to resolve the conflict between <br />
            the two major realms of Classical physics: Newtonian mechanics
          </p>
        </div>

        <div className="quality__viewport">
          <div
            className="quality__track"
            style={{ transform: `translateX(-${offset}%)` }}
          >
            {teachers.map((teacher) => (
              <div
                key={teacher.id}
                className="quality__slide"
                style={{ flex: `0 0 ${slideWidth}%` }}
              >
                <TeacherCard {...teacher} />
              </div>
            ))}
          </div>
        </div>

        {totalPages > 1 && (
          <div className="quality__controls">
            <button
              type="button"
              className="quality__nav"
              onClick={prev}
              disabled={index === 0}
              aria-label="Previous teachers"
            >
              <svg viewBox="0 0 24 24" fill="none"><path d="M15 6l-6 6 6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </button>

            <div className="quality__dots" role="tablist">
              {Array.from({ length: totalPages }).map((_, i) => (
                <button
                  key={i}
                  type="button"
                  role="tab"
                  aria-selected={i === index}
                  aria-label={`Go to slide ${i + 1}`}
                  className={`quality__dot ${i === index ? 'is-active' : ''}`}
                  onClick={() => goTo(i)}
                />
              ))}
            </div>

            <button
              type="button"
              className="quality__nav"
              onClick={next}
              disabled={index >= maxIndex}
              aria-label="Next teachers"
            >
              <svg viewBox="0 0 24 24" fill="none"><path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
