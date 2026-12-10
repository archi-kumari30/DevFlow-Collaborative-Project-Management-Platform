
export default function LoadingState() {
  return (
    <div
      className="project-message"
      role="status"
      aria-live="polite"
    >
      <span className="loading-spinner" aria-hidden="true" />
      <p>Loading projects...</p>
    </div>
  );
}
