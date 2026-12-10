
export default function ErrorState({ onRetry }) {
  return (
    <div className="project-message" role="alert">
      <h2>Unable to load projects</h2>

      <p>
        Something went wrong while loading the projects.
        Please try again.
      </p>

      <button
        type="button"
        className="retry-button"
        onClick={onRetry}
      >
        Try again
      </button>
    </div>
  );
}
