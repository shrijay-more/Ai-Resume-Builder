import "./Dashboard.css";
import useAuth from "../../context/useAuth.js";
import { useNavigate } from "react-router-dom";
import DashboardSidebar from "../../components/DashboardSidebar/DashboardSidebar.jsx";
import DashboardHeader from "../../components/DashboardHeader/DashboardHeader.jsx";
import DashboardWelcome from "../../components/DashboardWelcome/DashboardWelcome.jsx";
import ResumeList from "../../components/ResumeList/ResumeList.jsx";
import { useState, useEffect } from "react";
import { LoaderCircle, CircleAlert, RefreshCw } from "lucide-react";
import API from "../../services/api.js";

function Dashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [resumes, setResumes] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [retryCount, setRetryCount] = useState(0);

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

  // Handle sidebar keyboard and resize events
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

  // Fetch resumes from the backend
  useEffect(() => {
    const controller = new AbortController();

    API.get("/resumes", {
      signal: controller.signal,
    })
      .then((response) => {
        if (controller.signal.aborted) return;

        setResumes(response.data.resumes);
        setError("");
      })
      .catch((error) => {
        if (controller.signal.aborted) return;

        setError(
          error.response?.data?.message ||
            "Failed to fetch resumes."
        );
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      });

    return () => {
      controller.abort();
    };
  }, [retryCount]);

  // Retry fetching resumes
  const handleRetry = () => {
    setIsLoading(true);
    setError("");
    setRetryCount((previousCount) => previousCount + 1);
  };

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

          {isLoading ? (
            <div className="dashboard-loading" role="status">
              <LoaderCircle
                size={36}
                className="dashboard-spinner"
                aria-hidden="true"
              />

              <h3>Loading your resumes...</h3>
              <p>Please wait a moment.</p>
            </div>
          ) : error ? (
            <div className="dashboard-error">
              <CircleAlert
                size={36}
                className="dashboard-error-icon"
                aria-hidden="true"
              />

              <h3>Unable to load resumes</h3>
              <p role="alert">{error}</p>

              <button
                type="button"
                className="dashboard-retry-button"
                onClick={handleRetry}
              >
                <RefreshCw size={16} />
                <span>Try Again</span>
              </button>
            </div>
          ) : (
            <ResumeList
              resumes={resumes}
              onCreateResume={handleCreateResume}
              onEdit={handleEditResume}
              onDelete={handleDeleteResume}
            />
          )}
        </main>
      </div>
    </div>
  );
}

export default Dashboard;