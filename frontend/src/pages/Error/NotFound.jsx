import "./NotFound.css";
import { Link } from "react-router-dom";
import { FileText, FileQuestion, House } from "lucide-react";

function NotFound() {
  return (
    <main className="not-found-page">
      <div className="not-found-container">
        <Link to="/" replace className="not-found-brand">
          <div className="not-found-brand-icon">
            <FileText size={23} aria-hidden="true" />
          </div>

          <span>ResumeCraft</span>
        </Link>

        <div className="not-found-icon">
          <FileQuestion size={42} strokeWidth={1.5} aria-hidden="true" />
        </div>

        <p className="not-found-code">404</p>

        <h1>Page Not Found</h1>

        <p className="not-found-description">
          The page you are looking for doesn't exist or may have been moved.
        </p>

        <Link to="/" replace className="not-found-home-button">
          <House size={18} aria-hidden="true" />
          <span>Back to Home</span>
        </Link>
      </div>
    </main>
  );
}

export default NotFound;