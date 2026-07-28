import { FaDownload, FaArrowRight, FaGithub, FaLinkedin, FaMapMarkerAlt } from 'react-icons/fa';
import { personalInfo } from '../data/portfolioData';
import { scrollToSection } from '../hooks/useScrollReveal';
import Marquee from './Marquee';

const stats = [
  { value: '3+', label: 'Years' },
  { value: '15+', label: 'Projects' },
  { value: '4', label: 'Companies' },
];

const marqueeItems = [
  'React.js', 'TypeScript', 'JavaScript', 'Redux', 'Bootstrap',
  'Tailwind', 'REST API', 'Firebase', 'React Query', 'Node.js',
];

function Hero() {
  const [first, ...rest] = personalInfo.name.split(' ');

  return (
    <section id="home" className="hero">
      <div className="hero-mesh" />
      <div className="hero-grid-bg" />

      <div className="container">
        <div className="hero-layout">
          <div className="hero-copy">
            <div className="hero-status">
              <span className="pulse" />
              Available for work
            </div>

            <h1 className="hero-heading">
              <span className="hero-line">Hi, I&apos;m</span>
              <span className="hero-name-row">
                <span className="hero-name">{first}</span>
                <span className="hero-name outline">{rest.join(' ')}</span>
              </span>
            </h1>

            <p className="hero-role">{personalInfo.title}</p>
            <p className="hero-text">{personalInfo.summary}</p>

            <div className="hero-stats">
              {stats.map((s) => (
                <div key={s.label} className="stat-pill">
                  <strong>{s.value}</strong>
                  <span>{s.label}</span>
                </div>
              ))}
            </div>

            <div className="hero-btns">
              <button type="button" className="btn btn-glow" onClick={(e) => scrollToSection(e, '#projects')}>
                Explore Work <FaArrowRight />
              </button>
              <a href={personalInfo.cvFile} download="Mahmoud Amged CV.pdf" className="btn btn-line">
                <FaDownload /> CV
              </a>
            </div>

            <div className="hero-foot">
              <span><FaMapMarkerAlt /> {personalInfo.location}</span>
              <div className="hero-socials">
                <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><FaGithub /></a>
                <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><FaLinkedin /></a>
              </div>
            </div>
          </div>

          <div className="hero-visual">
            <div className="photo-stack">
              <div className="photo-frame" />
              <div className="photo-card">
                <img src={personalInfo.profileImage} alt={personalInfo.name} />
              </div>
              <div className="photo-tag">React Dev</div>
            </div>
          </div>
        </div>

        <Marquee items={marqueeItems} />
      </div>
    </section>
  );
}

export default Hero;
