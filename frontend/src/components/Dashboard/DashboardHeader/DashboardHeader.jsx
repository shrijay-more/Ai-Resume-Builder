import "./DashboardHeader.css";
import { Menu } from "lucide-react";

function DashboardHeader({
  user,
  title = "Dashboard",
  onMenuClick,
  isSidebarOpen,
}) {
  const initials =
    user?.fullName
      ?.trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((name) => name.charAt(0))
      .join("")
      .toUpperCase() || "U";

  return (
    <header className="dashboard-header">
      <div className="dashboard-header-left">
        <button
          type="button"
          className="dashboard-menu-button"
          onClick={onMenuClick}
          aria-label="Open navigation menu"
          aria-expanded={isSidebarOpen}
          aria-controls="dashboard-sidebar"
        >
          <Menu size={24} />
        </button>

        <div className="dashboard-header-title">
          <h2>{title}</h2>
          <p>Manage your workspace</p>
        </div>
      </div>

      <div className="dashboard-header-user">
        <div className="dashboard-user-avatar">{initials}</div>
        <div className="dashboard-user-details">
          <span className="dashboard-user-name">
            {user?.fullName || "User"}
          </span>

          <span className="dashboard-user-email">{user?.email}</span>
        </div>
      </div>
    </header>
  );
}

export default DashboardHeader;
