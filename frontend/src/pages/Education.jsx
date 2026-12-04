
import EducationCard from "../components/EducationCard";
import educationData from "../data/educationData";
import "../styles/Education.css";

function Education() {
  return (
    <section className="page-container education-section">
      <h1 className="section-title">My Education</h1>

      <p className="section-subtitle">
        My academic journey and educational qualifications.
      </p>

      <div className="education-list">
        {educationData.map((education, index) => (
          <EducationCard
            key={index}
            degree={education.degree}
            institution={education.institution}
            year={education.year}
            grade={education.grade}
            description={education.description}
          />
        ))}
      </div>
    </section>
  );
}

export default Education;
