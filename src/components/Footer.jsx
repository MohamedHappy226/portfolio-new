import { FaFacebookF, FaGithub, FaInstagram, FaLinkedinIn } from 'react-icons/fa';
import { links, person, resume, socials } from '../data/profile';

const ICON = { linkedin: FaLinkedinIn, github: FaGithub, facebook: FaFacebookF, instagram: FaInstagram };

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div>
          <b className="footer__name">{person.name}</b>
          <p className="muted">{person.title} · {person.location}</p>
          <p className="muted footer__small">
            Founder of{' '}
            <a href={links.morvex} target="_blank" rel="noopener noreferrer">
              MORVEX
            </a>{' '}
            and{' '}
            <a href={links.robovance} target="_blank" rel="noopener noreferrer">
              ROBOVANCE Academy
            </a>
            .
          </p>
        </div>
        <div className="footer__right">
          <div className="socials">
            {socials.map((s) => {
              const Icon = ICON[s.id];
              return (
                <a key={s.id} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}>
                  <Icon />
                </a>
              );
            })}
          </div>
          <a className="footer__cv" href={resume} download="Mohamed Saeed - CV.pdf">
            Download CV
          </a>
        </div>
      </div>
      <div className="container footer__base muted">© {new Date().getFullYear()} {person.name}. All rights reserved.</div>
    </footer>
  );
}
