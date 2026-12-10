
export default function EmptyState() {
  return (
    <div className="project-message">
      <div className="empty-state-icon" aria-hidden="true">
        ◈
      </div>

      <h2>No projects found</h2>

      <p>
        There are currently no projects to display.
      </p>
    </div>
  );
}
