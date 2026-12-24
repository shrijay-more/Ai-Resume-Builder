import "./DashboardSidebar.css";
import { NavLink, Link } from "react-router-dom";
import {
  FileText,
  LayoutDashboard,
  Files,
  LayoutTemplate,
  House,
  LogOut,
  X,
} from "lucide-react";

function DashboardSidebar({ onLogout, isOpen, onClose }) {
  return (
    <aside
      id="dashboard-sidebar"
      className={`dashboard-sidebar ${isOpen ? "sidebar-open" : ""}`}
    >
      <div className="sidebar-brand-row">
        <Link to="/" className="sidebar-brand">
          <div className="sidebar-brand-icon">
            <FileText size={22} />
          </div>

          <span>ResumeCraft</span>
        </Link>

        <button
          type="button"
          className="sidebar-close-button"
          onClick={onClose}
          aria-label="Close navigation menu"
        >
          <X size={22} />
        </button>
      </div>
      <nav className="sidebar-navigation" aria-label="Workspace">
        <p className="sidebar-section-label">Workspace</p>
        <NavLink to="/dashboard" end className="sidebar-link" onClick={onClose}>
          <LayoutDashboard size={20} />
          <span>Dashboard</span>
        </NavLink>
        <button type="button" className="sidebar-link" disabled>
          <Files size={20} />
          <span>My Resumes</span>
        </button>
        <button type="button" className="sidebar-link" disabled>
          <LayoutTemplate size={20} />
          <span>Templates</span>
        </button>
      </nav>

      <div className="sidebar-bottom">
        <Link to="/" className="sidebar-link">
          <House size={20} />
          <span>Back to Home</span>
        </Link>

        <button
          type="button"
          className="sidebar-link sidebar-logout"
          onClick={onLogout}
        >
          <LogOut size={20} />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
}

export default DashboardSidebar;
