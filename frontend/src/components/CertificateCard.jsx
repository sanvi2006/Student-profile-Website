
import "../styles/CertificateCard.css";

function CertificateCard({ title, issuer, date, image, certificateLink }) {
  return (
    <div className="certificate-card">
      <div className="certificate-image">
        <img
          src={image || "/images/certificate1.jpg"}
          alt={title}
        />
      </div>

      <div className="certificate-content">
        <h3>{title}</h3>
        <p className="certificate-issuer">{issuer}</p>
        <p className="certificate-date">{date}</p>

        {certificateLink && (
          <a
            href={certificateLink}
            target="_blank"
            rel="noopener noreferrer"
            className="certificate-link"
          >
            View Certificate →
          </a>
        )}
      </div>
    </div>
  );
}

export default CertificateCard;
