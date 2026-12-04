
import "../styles/SocialLinks.css";

function SocialLinks({ github, linkedin, instagram, email }) {
  const links = [
    { name: "GitHub", url: github },
    { name: "LinkedIn", url: linkedin },
    { name: "Instagram", url: instagram },
    { name: "Email", url: email ? `mailto:${email}` : "" }
  ];

  return (
    <div className="social-links">
      {links.map(
        (link) =>
          link.url && (
            <a
              key={link.name}
              href={link.url}
              target={link.name === "Email" ? undefined : "_blank"}
              rel={link.name === "Email" ? undefined : "noopener noreferrer"}
            >
              {link.name}
            </a>
          )
      )}
    </div>
  );
}

export default SocialLinks;
