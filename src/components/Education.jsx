import { FaGraduationCap } from 'react-icons/fa';
import { SiUdemy } from 'react-icons/si';
import { education, courses } from '../data/portfolioData';
import { getSkillIcon } from '../utils/skillIcons';
import Reveal from './Reveal';
import SectionHead from './SectionHead';

function Education() {
  return (
    <section id="education" className="section section-dark">
      <div className="container">
        <Reveal>
          <SectionHead label="Education" title="Learning path" />
        </Reveal>

        <div className="edu-row">
          {education.map((item, i) => (
            <Reveal key={item.title} direction="up" delay={i * 0.08}>
              <article className="edu-box">
                <FaGraduationCap className="edu-box-icon" />
                <h3>{item.title}</h3>
                <p className="edu-uni">{item.institution}</p>
                <span className="edu-year">{item.date}</span>
                {item.details.length > 0 && (
                  <div className="edu-note">
                    {item.details.map((d) => <p key={d}>{d}</p>)}
                  </div>
                )}
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <h3 className="courses-label"><SiUdemy /> Udemy Courses</h3>
        </Reveal>

        <div className="courses-row">
          {courses.map((c, i) => {
            const Icon = getSkillIcon(c.icon);
            return (
              <Reveal key={c.title} direction="left" delay={0.06 + i * 0.05}>
                <article className="course-box">
                  <div className="course-icon-wrap">
                    <Icon />
                  </div>
                  <div>
                    <h4>{c.title}</h4>
                    <p>{c.instructor}</p>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Education;
