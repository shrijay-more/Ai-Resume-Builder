import "./Dashboard.css";
import useAuth from "../../context/useAuth.js";
import { useNavigate } from "react-router-dom";
import DashboardSidebar from "../../components/DashboardSiderbar/DashboardSidebar.jsx";
import DashboardHeader from "../../components/DashboardHeader/DashboardHeader.jsx";
import DashboardWelcome from "../../components/DashboardWelcome/DashboardWelcome.jsx";
function Dashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/login", {
      replace: true,
    });
  };

  const handleCreateResume = () => {
    console.log("Create resume clicked");
  };
  return (
    <div className="dashboard-layout">
      <DashboardSidebar onLogout={handleLogout} />
      <div className="dashboard-workspace">
        <DashboardHeader user={user} title="Dashboard" />
        <main className="dashboard-content">
          <DashboardWelcome user={user} onCreateResume={handleCreateResume} />
        </main>
      </div>
    </div>
  );
}

export default Dashboard;
