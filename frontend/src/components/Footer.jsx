
import "../styles/Footer.css";

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-brand">
          <h2>MyPortfolio</h2>
          <p>Building my future through learning and technology.</p>
        </div>

        <div className="footer-bottom">
          <p>
            © {currentYear} MyPortfolio. All rights reserved.
          </p>
          <p>Designed with passion and creativity.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
