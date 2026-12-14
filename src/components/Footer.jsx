import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faFacebook,
  faGithub,
  faInstagram,
  faLinkedin,
  faXTwitter,
  faYoutube,
} from '@fortawesome/free-brands-svg-icons';
import { socials } from '../content.js';

const ICONS = {
  instagram: faInstagram,
  facebook: faFacebook,
  linkedin: faLinkedin,
  x: faXTwitter,
  youtube: faYoutube,
  github: faGithub,
};

export function Footer() {
  return (
    <footer className="footer">
      <ul className="footer__socials">
        {socials.map((s) => (
          <li key={s.name}>
            <a href={s.href} aria-label={s.name} target="_blank" rel="noreferrer">
              <FontAwesomeIcon icon={ICONS[s.icon]} size="lg" />
            </a>
          </li>
        ))}
      </ul>
      <p className="footer__note">© {new Date().getFullYear()} Jesus Punlay</p>
    </footer>
  );
}
