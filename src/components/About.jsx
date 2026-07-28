import { aboutText } from '../data/portfolioData';
import Reveal from './Reveal';
import SectionHead from './SectionHead';

function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <div className="about-grid">
          <Reveal direction="left">
            <SectionHead label="About" title="Crafting digital experiences with code" />
          </Reveal>
          <Reveal direction="right" delay={0.1}>
            <div className="about-card">
              {aboutText.map((p) => (
                <p key={p.slice(0, 30)}>{p}</p>
              ))}
              <div className="about-accent" />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export default About;
