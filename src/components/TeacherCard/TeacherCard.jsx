import facebookIcon from '../../assets/facebook.svg';
import twitterIcon from '../../assets/twitter.svg';
import instagramIcon from '../../assets/instagram.svg';
import './TeacherCard.scss';

const socialIcons = {
  facebook: facebookIcon,
  twitter: twitterIcon,
  instagram: instagramIcon
};

export default function TeacherCard({ name, role, photo, socials }) {
  return (
    <div className="teacher-card">
      <div className="teacher-card__photo">
        <img src={photo} alt={name} loading="lazy" />
      </div>
      <h3 className="teacher-card__name">{name}</h3>
      <p className="teacher-card__role">{role}</p>
      <div className="teacher-card__socials">
        {Object.entries(socials).map(([key, href]) => (
          <a key={key} href={href} aria-label={`${name} on ${key}`}>
            <img src={socialIcons[key]} alt="" aria-hidden="true" />
          </a>
        ))}
      </div>
    </div>
  );
}
