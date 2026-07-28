import { skillCategories } from '../data/portfolioData';
import { getSkillIcon } from '../utils/skillIcons';
import Reveal from './Reveal';
import SectionHead from './SectionHead';

function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <Reveal>
          <SectionHead label="Skills" title="Tools I work with" />
        </Reveal>

        <div className="bento-skills">
          {skillCategories.map((cat, i) => (
            <Reveal key={cat.title} direction="up" delay={i * 0.06}>
              <div className={`bento-skill bento-skill--${(i % 3) + 1}`}>
                <h3>{cat.title}</h3>
                <div className="bento-skill-list">
                  {cat.skills.map((skill) => {
                    const Icon = getSkillIcon(skill.icon);
                    return (
                      <span key={skill.name} className="bento-chip">
                        <Icon /> {skill.name}
                      </span>
                    );
                  })}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
