
import "../styles/SkillCard.css";

function SkillCard({ name, level, category }) {
  return (
    <div className="skill-card">
      <div className="skill-card-header">
        <h3>{name}</h3>
        <span>{level}%</span>
      </div>

      <p className="skill-category">{category}</p>

      <div className="skill-progress">
        <div
          className="skill-progress-fill"
          style={{ width: `${level}%` }}
        ></div>
      </div>
    </div>
  );
}

export default SkillCard;
