
import ContactForm from "../components/ContactForm";
import SocialLinks from "../components/SocialLinks";
import "../styles/Contact.css";

function Contact() {
  return (
    <section className="page-container contact-section">
      <h1 className="section-title">Contact Me</h1>

      <p className="section-subtitle">
        Have a question or opportunity? Feel free to get in touch.
      </p>

      <div className="contact-container">
        <div className="contact-info">
          <h2>Let's Connect!</h2>

          <p>
            I would love to hear from you. You can contact me
            for collaborations, projects or professional
            opportunities.
          </p>

          <div className="contact-detail">
            <h4>Email</h4>
            <p>your-email@example.com</p>
          </div>

          <div className="contact-detail">
            <h4>Location</h4>
            <p>Your City, India</p>
          </div>

          <SocialLinks
            github=""
            linkedin=""
            instagram=""
            email="your-email@example.com"
          />
        </div>

        <div className="contact-form-container">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}

export default Contact;
