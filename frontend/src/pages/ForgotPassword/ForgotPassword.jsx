import "./ForgotPassword.css";
import { useState } from "react";
import API from "../../services/api.js";
import { Link, useNavigate, useLocation } from "react-router-dom";

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();

  const handleBackToLogin = (event) => {
    // Preserve opening the link in a new tab.
    if (
      event.button !== 0 ||
      event.ctrlKey ||
      event.metaKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    if (location.state?.openedFromLogin) {
      event.preventDefault();
      navigate(-1);
    }
  };

  const handleForgotPassword = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");

    try {
      setLoading(true);

      await API.post("/auth/forgot-password", {
        email: email.trim(),
      });

      setMessage(
        "If an account exists with this email address, you will receive a password reset link.",
      );
    } catch (error) {
      setError(
        error.response?.data?.message ||
          "Unable to send reset link. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="forgot-password-page">
      <div className="forgot-password-container">
        <div className="forgot-password-header">
          <h2>ResumeCraft</h2>
          <h1>Forgot Your Password?</h1>

          <p>
            No worries! Enter your registered email address and we'll send you
            a link to reset your password.
          </p>
        </div>

        <form
          className="forgot-password-form"
          onSubmit={handleForgotPassword}
        >
          <div className="form-group">
            <label htmlFor="email">Email Address</label>

            <input
              type="email"
              id="email"
              name="email"
              placeholder="Enter your registered email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          {error && <p className="form-error">{error}</p>}

          {message && <p className="form-success">{message}</p>}

          <button
            type="submit"
            className="forgot-password-btn"
            disabled={loading}
          >
            {loading ? "Sending Reset Link..." : "Send Reset Link"}
          </button>
        </form>

        <p className="back-to-login">
          Remember your password?{" "}
          <Link
            to="/login"
            replace
            state={location.state?.loginState ?? null}
            onClick={handleBackToLogin}
          >
            Back to Login
          </Link>
        </p>
      </div>
    </div>
  );
}

export default ForgotPassword;