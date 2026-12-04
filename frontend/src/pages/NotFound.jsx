
import { Link } from "react-router-dom";
import "../styles/NotFound.css";

function NotFound() {
  return (
    <section className="not-found">
      <h1>404</h1>

      <h2>Page Not Found</h2>

      <p>
        Sorry! The page you are looking for does not exist
        or may have been moved.
      </p>

      <Link to="/" className="primary-btn">
        Back to Home
      </Link>
    </section>
  );
}

export default NotFound;
