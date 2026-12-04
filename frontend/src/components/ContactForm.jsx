
import { useState } from "react";
import "../styles/ContactForm.css";

function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (!formData.name || !formData.email || !formData.message) {
      alert("Please fill in all required fields.");
      return;
    }

    const subject = encodeURIComponent(
      formData.subject || "Portfolio Contact"
    );

    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
    );

    window.location.href = `mailto:your-email@example.com?subject=${subject}&body=${body}`;
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <label htmlFor="name">Your Name *</label>
      <input
        id="name"
        name="name"
        type="text"
        placeholder="Enter your name"
        value={formData.name}
        onChange={handleChange}
        required
      />

      <label htmlFor="email">Your Email *</label>
      <input
        id="email"
        name="email"
        type="email"
        placeholder="Enter your email"
        value={formData.email}
        onChange={handleChange}
        required
      />

      <label htmlFor="subject">Subject</label>
      <input
        id="subject"
        name="subject"
        type="text"
        placeholder="Enter subject"
        value={formData.subject}
        onChange={handleChange}
      />

      <label htmlFor="message">Message *</label>
      <textarea
        id="message"
        name="message"
        rows="5"
        placeholder="Write your message"
        value={formData.message}
        onChange={handleChange}
        required
      />

      <button type="submit" className="primary-btn">
        Send Message
      </button>
    </form>
  );
}

export default ContactForm;
