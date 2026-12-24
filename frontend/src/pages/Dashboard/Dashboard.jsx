import "./Dashboard.css";
import useAuth from "../../context/useAuth.js";
import { useNavigate } from "react-router-dom";
import DashboardSidebar from "../../components/DashboardSiderbar/DashboardSidebar.jsx";
import DashboardHeader from "../../components/DashboardHeader/DashboardHeader.jsx";
import DashboardWelcome from "../../components/DashboardWelcome/DashboardWelcome.jsx";
import ResumeList from "../../components/ResumeList/ResumeList.jsx";
import { useState, useEffect } from "react";

const sampleResumes = [
  {
    _id: "sample-001",
    title: "Software Developer Resume",
    selectedTemplate: "professional",
    updatedAt: "2026-12-24T09:30:00.000Z",
  },
  {
    _id: "sample-002",
    title: "Frontend Developer Resume",
    selectedTemplate: "professional",
    updatedAt: "2026-12-22T10:15:00.000Z",
  },
  {
    _id: "sample-003",
    title: "Full Stack Developer Resume",
    selectedTemplate: "professional",
    updatedAt: "2026-12-20T08:45:00.000Z",
  },
];

function Dashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    navigate("/login", {
      replace: true,
    });
  };

  const handleCreateResume = () => {
    console.log("Create resume clicked");
  };

  const handleEditResume = (resumeId) => {
    console.log("Edit resume:", resumeId);
  };

  const handleDeleteResume = (resumeId) => {
    console.log("Delete resume:", resumeId);
  };

  const openSidebar = () => {
    setIsSidebarOpen(true);
  };

  const closeSidebar = () => {
    setIsSidebarOpen(false);
  };

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsSidebarOpen(false);
      }
    };

    const handleResize = () => {
      if (window.innerWidth > 768) {
        setIsSidebarOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <div className="dashboard-layout">
      <DashboardSidebar
        onLogout={handleLogout}
        isOpen={isSidebarOpen}
        onClose={closeSidebar}
      />
      {isSidebarOpen && (
        <div
          className="dashboard-sidebar-overlay"
          onClick={closeSidebar}
          aria-hidden="true"
        />
      )}
      <div className="dashboard-workspace">
        <DashboardHeader
          user={user}
          title="Dashboard"
          onMenuClick={openSidebar}
          isSidebarOpen={isSidebarOpen}
        />
        <main className="dashboard-content">
          <DashboardWelcome user={user} />
          <ResumeList
            resumes={sampleResumes}
            onCreateResume={handleCreateResume}
            onEdit={handleEditResume}
            onDelete={handleDeleteResume}
          />
        </main>
      </div>
    </div>
  );
}

export default Dashboard;
