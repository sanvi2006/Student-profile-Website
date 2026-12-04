
import "../styles/EducationCard.css";

function EducationCard({ degree, institution, year, grade, description }) {
  return (
    <div className="education-card">
      <div className="education-year">{year}</div>

      <div className="education-content">
        <h3>{degree}</h3>
        <h4>{institution}</h4>

        {grade && <p className="education-grade">{grade}</p>}

        {description && <p>{description}</p>}
      </div>
    </div>
  );
}

export default EducationCard;
