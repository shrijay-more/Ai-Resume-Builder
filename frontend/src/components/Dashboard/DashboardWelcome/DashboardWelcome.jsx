import "./DashboardWelcome.css";
function DashboardWelcome({ user}) {
  const firstName = user?.fullName?.trim().split(/\s+/)[0] || "there";

  return (
    <section className="dashboard-welcome">
      <div className="welcome-heading">
        <h1>Welcome back, {firstName}!</h1>

        <p>Create and manage your professional resumes.</p>
      </div>
    </section>
  );
}

export default DashboardWelcome;
