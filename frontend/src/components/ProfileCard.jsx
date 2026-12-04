
import "../styles/ProfileCard.css";

function ProfileCard({ name, role, image, description }) {
  return (
    <div className="profile-card">
      <div className="profile-image">
        <img src={image || "/images/profile.jpg"} alt={name} />
      </div>

      <div className="profile-info">
        <h2>{name || "Your Name"}</h2>
        <h4>{role || "Student | Developer"}</h4>
        <p>
          {description ||
            "Welcome to my personal portfolio. Explore my education, skills and projects."}
        </p>
      </div>
    </div>
  );
}

export default ProfileCard;
