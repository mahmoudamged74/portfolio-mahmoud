import { FaExternalLinkAlt, FaLock } from 'react-icons/fa';
import Reveal from './Reveal';

const GRADIENTS = [
  'linear-gradient(135deg, #1a1f2c 0%, #2d3748 100%)',
  'linear-gradient(135deg, #1e293b 0%, #334155 100%)',
  'linear-gradient(135deg, #0f172a 0%, #1e3a5f 100%)',
  'linear-gradient(135deg, #18181b 0%, #3f3f46 100%)',
];

function getGradient(id) {
  let hash = 0;
  for (let i = 0; i < id.length; i++) hash = id.charCodeAt(i) + ((hash << 5) - hash);
  return GRADIENTS[Math.abs(hash) % GRADIENTS.length];
}

function ProjectCard({ project, index = 0 }) {
  const num = String(index + 1).padStart(2, '0');

  const initials = project.title
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase();

  const visual = (
    <div className={`pc-visual ${project.imageFit === 'contain' ? 'pc-visual--contain' : ''}`}>
      {project.image ? (
        <img src={project.image} alt={project.title} loading="lazy" />
      ) : (
        <div className="pc-fallback" style={{ background: getGradient(project.id) }}>
          <span>{initials}</span>
        </div>
      )}
      <div className="pc-visual-overlay" />
      <span className="pc-num">{num}</span>
      {project.link ? (
        <span className="pc-badge pc-badge--live">Live</span>
      ) : (
        <span className="pc-badge pc-badge--private"><FaLock /> Private</span>
      )}
    </div>
  );

  const body = (
    <div className="pc-body">
      <div className="pc-top">
        <h3>{project.title}</h3>
        {project.link && <FaExternalLinkAlt className="pc-arrow-icon" />}
      </div>
      <p>{project.description}</p>
      <div className="pc-stack">
        {project.tech.slice(0, 4).map((t) => (
          <span key={t}>{t}</span>
        ))}
      </div>
    </div>
  );

  const className = `pc-card ${project.link ? 'pc-card--link' : ''}`;

  return (
    <Reveal direction="up" delay={index * 0.06}>
      {project.link ? (
        <a href={project.link} target="_blank" rel="noopener noreferrer" className={className}>
          {visual}
          {body}
        </a>
      ) : (
        <article className={className}>
          {visual}
          {body}
        </article>
      )}
    </Reveal>
  );
}

export default ProjectCard;
