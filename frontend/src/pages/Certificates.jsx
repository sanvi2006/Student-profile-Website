
import CertificateCard from "../components/CertificateCard";
import certificatesData from "../data/certificatesData";
import "../styles/Certificates.css";

function Certificates() {
  return (
    <section className="page-container certificates-section">
      <h1 className="section-title">My Certificates</h1>

      <p className="section-subtitle">
        Courses, certifications and achievements I have earned.
      </p>

      <div className="certificates-grid">
        {certificatesData.map((certificate, index) => (
          <CertificateCard
            key={index}
            title={certificate.title}
            issuer={certificate.issuer}
            date={certificate.date}
            image={certificate.image}
            certificateLink={certificate.certificateLink}
          />
        ))}
      </div>
    </section>
  );
}

export default Certificates;
