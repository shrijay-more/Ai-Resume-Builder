import "./Dashboard.css";
import useAuth from "../../context/useAuth.js";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/login", {
      replace: true,
    });
  };
  return (
    <div>
      <h1>Dashboard</h1>
      <p>Welcome, {user?.fullName}</p>
      <button onClick={handleLogout}>logout</button>
    </div>
  );
}

export default Dashboard;
