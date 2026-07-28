import { FaEnvelope, FaMapMarkerAlt, FaPhone, FaGithub, FaLinkedin } from 'react-icons/fa';
import { personalInfo } from '../data/portfolioData';
import Reveal from './Reveal';
import SectionHead from './SectionHead';

function Contact() {
  return (
    <section id="contact" className="section">
      <div className="container">
        <Reveal>
          <SectionHead label="Contact" title="Let's build something" align="center" />
        </Reveal>

        <Reveal delay={0.1}>
          <div className="contact-panel">
            <p className="contact-msg">
              Open for freelance & full-time roles. Drop a message — I usually reply within 24h.
            </p>

            <div className="contact-grid">
              <a href={`mailto:${personalInfo.email}`} className="contact-cell">
                <FaEnvelope />
                <div>
                  <small>Email</small>
                  <span>{personalInfo.email}</span>
                </div>
              </a>
              <a href={personalInfo.phoneLink} target="_blank" rel="noopener noreferrer" className="contact-cell">
                <FaPhone />
                <div>
                  <small>Phone</small>
                  <span>{personalInfo.phone}</span>
                </div>
              </a>
              <a
                href={`https://www.google.com/maps?q=${encodeURIComponent(personalInfo.location)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-cell"
              >
                <FaMapMarkerAlt />
                <div>
                  <small>Location</small>
                  <span>{personalInfo.location}</span>
                </div>
              </a>
            </div>

            <div className="contact-socials">
              <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><FaGithub /></a>
              <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><FaLinkedin /></a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default Contact;
