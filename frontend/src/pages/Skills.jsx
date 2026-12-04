
import SkillCard from "../components/SkillCard";
import skillsData from "../data/skillsData";
import "../styles/Skills.css";

function Skills() {
  return (
    <section className="page-container skills-section">
      <h1 className="section-title">My Skills</h1>

      <p className="section-subtitle">
        Technologies and tools I am learning and working with.
      </p>

      <div className="skills-grid">
        {skillsData.map((skill, index) => (
          <SkillCard
            key={index}
            name={skill.name}
            level={skill.level}
            category={skill.category}
          />
        ))}
      </div>
    </section>
  );
}

export default Skills;
