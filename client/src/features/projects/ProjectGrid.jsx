
import ProjectCard from './ProjectCard.jsx';

export default function ProjectGrid({ projects }) {
  return (
    <section
      className="project-grid"
      aria-label="Projects list"
    >
      {projects.map((project) => (
        <ProjectCard
          key={project.id}
          project={project}
        />
      ))}
    </section>
  );
}
