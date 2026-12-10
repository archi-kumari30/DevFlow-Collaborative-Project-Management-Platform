
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

import LoadingState from '../components/LoadingState.jsx';
import EmptyState from '../components/EmptyState.jsx';
import ErrorState from '../components/ErrorState.jsx';

import ProjectGrid from '../features/projects/ProjectGrid.jsx';
import { getProjects } from '../features/projects/projectService.js';

export default function ProjectsPage() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    let isActive = true;

    async function loadProjects() {
      setLoading(true);
      setError(false);

      try {
        const data = await getProjects();

        if (!Array.isArray(data)) {
          throw new Error('Invalid projects response');
        }

        if (isActive) {
          setProjects(data);
        }
      } catch (err) {
        if (isActive) {
          setError(true);
        }
      } finally {
        if (isActive) {
          setLoading(false);
        }
      }
    }

    loadProjects();

    return () => {
      isActive = false;
    };
  }, [retryCount]);

  function handleRetry() {
    setRetryCount((count) => count + 1);
  }

  return (
    <main className="projects-shell">
      <nav className="projects-nav" aria-label="Main navigation">
        <Link to="/" className="brand">
          ◈ DevFlow
        </Link>

        <span className="nav-note">
          Team workspace
        </span>
      </nav>

      <header className="projects-header">
        <p className="eyebrow">WORKSPACE</p>

        <h1>Projects</h1>

        <p className="projects-intro">
          View and keep track of your projects in one place.
        </p>
      </header>

      <section className="projects-content">
        {loading ? (
          <LoadingState />
        ) : error ? (
          <ErrorState onRetry={handleRetry} />
        ) : projects.length === 0 ? (
          <EmptyState />
        ) : (
          <>
            <div className="projects-section-heading">
              <h2>All Projects</h2>

              <span>
                {projects.length}{' '}
                {projects.length === 1 ? 'project' : 'projects'}
              </span>
            </div>

            <ProjectGrid projects={projects} />
          </>
        )}
      </section>
    </main>
  );
}
