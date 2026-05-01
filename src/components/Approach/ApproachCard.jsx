export default function ApproachCard({ icon, title, description }) {
  return (
    <article className="approach-card">
      <div className="approach-card__icon">
        <img src={icon} alt="" aria-hidden="true" />
      </div>
      <h3 className="approach-card__title">{title}</h3>
      <span className="approach-card__divider" aria-hidden="true" />
      <p className="approach-card__copy">{description}</p>
    </article>
  );
}
