import { footerColumns, contactInfo } from '../../data/footer';
import contactIcon from '../../assets/contact.svg';
import emailIcon from '../../assets/email.svg';
import locationIcon from '../../assets/location.svg';
import facebookIcon from '../../assets/facebook.svg';
import twitterIcon from '../../assets/twitter.svg';
import instagramIcon from '../../assets/instagram.svg';
import './Footer.scss';

const socials = [
  { key: 'facebook', label: 'Facebook', icon: facebookIcon },
  { key: 'instagram', label: 'Instagram', icon: instagramIcon },
  { key: 'twitter', label: 'Twitter', icon: twitterIcon }
];

export default function Footer() {
  return (
    <footer id="contact" className="site-footer">
      <div className="site-footer__main">
        <div className="container">
          <div className="row g-4 site-footer__grid">
            {footerColumns.map((col) => (
              <div key={col.heading} className="col-6 col-md-4 col-lg-2">
                <h4 className="site-footer__heading">{col.heading}</h4>
                <ul className="site-footer__links">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <a href={link.href}>{link.label}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <div className="col-12 col-md-8 col-lg-4">
              <h4 className="site-footer__heading">Get In Touch</h4>
              <ul className="site-footer__contact">
                <li>
                  <span className="site-footer__contact-icon">
                    <img src={contactIcon} alt="" aria-hidden="true" />
                  </span>
                  <a href={`tel:${contactInfo.phone.replace(/[^0-9+]/g, '')}`}>{contactInfo.phone}</a>
                </li>
                <li>
                  <span className="site-footer__contact-icon">
                    <img src={locationIcon} alt="" aria-hidden="true" />
                  </span>
                  <span>{contactInfo.address}</span>
                </li>
                <li>
                  <span className="site-footer__contact-icon">
                    <img src={emailIcon} alt="" aria-hidden="true" />
                  </span>
                  <a href={`mailto:${contactInfo.email}`}>{contactInfo.email}</a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="site-footer__base">
        <div className="container site-footer__base-inner">
          <p className="site-footer__copy">Made With Love By Figmaland All Right Reserved</p>
          <ul className="site-footer__social">
            {socials.map(({ key, label, icon }) => (
              <li key={key}>
                <a href="#" aria-label={label}>
                  <img src={icon} alt="" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
