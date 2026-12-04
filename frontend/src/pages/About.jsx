
import "../styles/About.css";

function About() {
  return (
    <section className="page-container about-section">
      <h1 className="section-title">About Me</h1>

      <p className="section-subtitle">
        Get to know more about me, my interests and my goals.
      </p>

      <div className="about-content">
        <div className="about-image">
          <img
            src="/images/profile.jpg"
            alt="My profile"
          />
        </div>

        <div className="about-text">
          <h2>Who Am I?</h2>

          <p>
            Hello! I am a Computer Science student with a strong
            interest in technology, software development and
            problem-solving.
          </p>

          <p>
            I enjoy learning programming languages, exploring
            new technologies and developing projects that solve
            real-world problems.
          </p>

          <p>
            My goal is to improve my technical skills, gain
            practical experience and become a skilled software
            developer.
          </p>

          <div className="about-details">
            <p><strong>Field:</strong> Computer Science</p>
            <p><strong>Interests:</strong> Coding, AI and Web Development</p>
            <p><strong>Goal:</strong> Software Developer</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
