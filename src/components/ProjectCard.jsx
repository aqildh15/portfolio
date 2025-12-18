// components/ProjectCard.jsx
function ProjectCard({ title, description, stack, contribution, liveLink, githubLink }) {
  return (
    <div className="project-card">
      <h3>{title}</h3>
      <p>{description}</p>
      <p><strong>Tech Stack:</strong> {stack}</p>
      <p><strong>Contribution:</strong> {contribution}</p>

{githubLink && (
        <p className="github-link">
          <strong>GitHub Repository (Team Project):</strong><br />
          <a href={githubLink} target="_blank" rel="noopener noreferrer">{githubLink}</a>
        </p>
      )}

      {liveLink && (
        <a href={liveLink} target="_blank" rel="noopener noreferrer" className="project-link">
          View Live Project
        </a>
      )}
    </div>
  );
}

export default ProjectCard;