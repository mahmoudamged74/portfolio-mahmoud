import { Link } from 'react-router-dom';
import ProjectCard from './ProjectCard';
import Reveal from './Reveal';
import SectionHead from './SectionHead';

function Projects({ projectsList, showViewMore = false }) {
  return (
    <section id="projects" className="section section-dark">
      <div className="container">
        <Reveal>
          <SectionHead
            label="Work"
            title={showViewMore ? 'Selected Projects' : 'All Projects'}
            align="center"
          />
        </Reveal>

        <div className="pc-grid">
          {projectsList.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>

        {showViewMore && (
          <Reveal delay={0.12}>
            <div className="section-cta">
              <Link to="/projects" className="btn btn-line">See all projects</Link>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}

export default Projects;
