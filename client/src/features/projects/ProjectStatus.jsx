
export default function ProjectStatus({ status }) {
  const statusText = status
    ? String(status).replaceAll('_', ' ')
    : 'Unknown';

  return (
    <span
      className="project-status"
      aria-label={`Project status: ${statusText}`}
    >
      <span className="project-status-dot" aria-hidden="true" />
      {statusText}
    </span>
  );
}
