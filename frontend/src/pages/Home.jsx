
import { Link } from "react-router-dom";
import ProfileCard from "../components/ProfileCard";
import SocialLinks from "../components/SocialLinks";
import "../styles/Home.css";

function Home() {
  return (
    <section className="home-section">
      <div className="home-container">
        <div className="home-text">
          <p className="home-greeting">HELLO, WELCOME TO MY PORTFOLIO</p>

          <h1>
            Hi, I'm <span>Your Name</span>
          </h1>

          <h2>Student | Aspiring Software Developer</h2>

          <p className="home-description">
            I am a passionate student interested in technology,
            programming and creating meaningful projects.
            Explore my portfolio to learn more about me.
          </p>

          <div className="home-buttons">
            <Link to="/projects" className="primary-btn">
              View My Projects
            </Link>

            <Link to="/contact" className="secondary-btn">
              Contact Me
            </Link>
          </div>

          <SocialLinks
            github=""
            linkedin=""
            instagram=""
            email=""
          />
        </div>

        <div className="home-profile">
          <ProfileCard
            name="Your Name"
            role="Computer Science Student"
            image="/images/profile.jpg"
            description="Learning, building and growing every day."
          />
        </div>
      </div>
    </section>
  );
}

export default Home;
