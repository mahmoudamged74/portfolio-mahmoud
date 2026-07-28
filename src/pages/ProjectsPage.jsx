import Projects from '../components/Projects';
import { projects } from '../data/portfolioData';

function ProjectsPage() {
  return (
    <main className="projects-page">
      <Projects projectsList={projects} />
    </main>
  );
}

export default ProjectsPage;
