import heroCover from '../../assets/hero-right.svg';
import './Hero.scss';

export default function Hero() {
  return (
    <section id="home" className="hero section-full">
      <div className="hero__inner">
        <div className="hero__copy">
          <p className="eyebrow hero__eyebrow">Welcome</p>
          <h1 className="hero__title">
            Best Learning <br /> Opportunities
          </h1>
          <p className="muted hero__lead">
            Our goal is to make online <br /> education work for everyone.
          </p>

          <div className="hero__actions">
            <a href="#join" className="btn btn-sage hero__join">Join Us</a>
            <a href="#about" className="btn hero__learn">Learn More</a>
          </div>
        </div>

        <div className="hero__visual">
          <img src={heroCover} alt="Student carrying books" className="hero__image" />
        </div>
      </div>
    </section>
  );
}
