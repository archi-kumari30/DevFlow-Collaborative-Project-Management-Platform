
import ProjectStatus from './ProjectStatus.jsx';

export default function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <div className="project-card-header">
        <h2 className="project-card-title">
          {project.name}
        </h2>

        <ProjectStatus status={project.status} />
      </div>

      <p className="project-card-description">
        {project.description || 'No description available.'}
      </p>

      {project.createdAt && (
        <p className="project-card-date">
          Created{' '}
          <time dateTime={project.createdAt}>
            {new Date(project.createdAt).toLocaleDateString()}
          </time>
        </p>
      )}
    </article>
  );
}
