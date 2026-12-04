
import ProjectCard from "../components/ProjectCard";
import projectsData from "../data/projectsData";
import "../styles/Projects.css";

function Projects() {
  return (
    <section className="page-container projects-section">
      <h1 className="section-title">My Projects</h1>

      <p className="section-subtitle">
        Explore the projects I have created and worked on.
      </p>

      <div className="projects-grid">
        {projectsData.map((project, index) => (
          <ProjectCard
            key={index}
            title={project.title}
            description={project.description}
            image={project.image}
            technologies={project.technologies}
            projectLink={project.projectLink}
          />
        ))}
      </div>
    </section>
  );
}

export default Projects;
