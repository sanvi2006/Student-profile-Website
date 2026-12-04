
import "../styles/ProjectCard.css";

function ProjectCard({ title, description, image, technologies, projectLink }) {
  return (
    <div className="project-card">
      <div className="project-image">
        <img
          src={image || "/images/project1.jpg"}
          alt={title}
        />
      </div>

      <div className="project-content">
        <h3>{title}</h3>

        <p>{description}</p>

        <div className="project-technologies">
          {technologies?.map((technology, index) => (
            <span key={index}>{technology}</span>
          ))}
        </div>

        {projectLink && (
          <a
            href={projectLink}
            target="_blank"
            rel="noopener noreferrer"
            className="project-link"
          >
            View Project →
          </a>
        )}
      </div>
    </div>
  );
}

export default ProjectCard;
