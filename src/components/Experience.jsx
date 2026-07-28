import { experience } from '../data/portfolioData';
import Reveal from './Reveal';
import SectionHead from './SectionHead';

function Experience() {
  return (
    <section id="experience" className="section section-dark">
      <div className="container">
        <Reveal>
          <SectionHead label="Experience" title="Where I've worked" align="center" />
        </Reveal>

        <div className="exp-track">
          {experience.map((job, i) => (
            <Reveal key={job.company + job.date} direction={i % 2 === 0 ? 'left' : 'right'} delay={i * 0.08}>
              <article className="exp-node">
                <div className="exp-node-marker" />
                <div className="exp-node-body">
                  <div className="exp-node-top">
                    <span className="exp-time">{job.date}</span>
                    <span className="exp-place">{job.location}</span>
                  </div>
                  <h3>{job.title}</h3>
                  <p className="exp-org">
                    {job.link ? (
                      <a href={job.link} target="_blank" rel="noopener noreferrer">{job.company}</a>
                    ) : (
                      job.company
                    )}
                  </p>

                  {job.projects?.length > 0 && (
                    <div className="exp-projects">
                      {job.projects.map((proj) => (
                        <span key={proj} className="exp-project-tag">{proj}</span>
                      ))}
                    </div>
                  )}

                  <ul>
                    {job.points.map((pt) => (
                      <li key={pt.slice(0, 40)}>{pt}</li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Experience;
