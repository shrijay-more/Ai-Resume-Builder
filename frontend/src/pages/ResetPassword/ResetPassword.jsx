import { useState } from "react";
import "./ResetPassword.css";
import { Link, useParams } from "react-router-dom";
import API from "../../services/api.js";
import useAuth from "../../context/useAuth.js";

function ResetPassword() {
  const { token } = useParams();
  const { clearAuth } = useAuth();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [isResetSuccessful, setIsResetSuccessful] = useState(false);

  const handleResetPassword = async (e) => {
    e.preventDefault();

    if (isResetSuccessful || loading) {
      return;
    }

    setMessage("");
    setError("");

    if (!token) {
      setError("Invalid password reset link.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    try {
      setLoading(true);

      await API.post(`/auth/reset-password/${token}`, {
        password,
      });
     

      clearAuth();
    
      setMessage(
        "Password reset successfully. You can now log in with your new password.",
      );

      setPassword("");
      setConfirmPassword("");
      setIsResetSuccessful(true);
    } catch (error) {
      setError(
        error.response?.data?.message ||
          "Unable to reset password. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="reset-password-page">
      <div className="reset-password-container">
        <div className="reset-password-header">
          <h2>ResumeCraft</h2>
          <h1>Create a New Password</h1>
          <p>
            Choose a strong password for your account. Make sure you can
            remember it.
          </p>
        </div>

        <form className="reset-password-form" onSubmit={handleResetPassword}>
          <div className="form-group">
            <label htmlFor="newPassword">New Password</label>

            <div className="password-input">
              <input
                type={showPassword ? "text" : "password"}
                id="newPassword"
                name="newPassword"
                placeholder="Enter your new password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="new-password"
                disabled={loading || isResetSuccessful}
                required
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="confirmNewPassword">Confirm New Password</label>

            <div className="password-input">
              <input
                type={showConfirmPassword ? "text" : "password"}
                id="confirmNewPassword"
                name="confirmNewPassword"
                placeholder="Confirm your new password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                autoComplete="new-password"
                disabled={loading || isResetSuccessful}
                required
              />

              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              >
                {showConfirmPassword ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          {error && (
            <p className="form-error" role="alert">
              {error}
            </p>
          )}

          {message && (
            <p className="form-success" role="status">
              {message}
            </p>
          )}

          <button
            type="submit"
            className="reset-password-btn"
            disabled={loading || isResetSuccessful}
          >
            {loading
              ? "Resetting Password..."
              : isResetSuccessful
                ? "Password Reset Successful"
                : "Reset Password"}
          </button>
        </form>

        <p className="back-to-login">
          {isResetSuccessful
            ? "Password updated successfully. "
            : "Remember your password? "}

          <Link to="/login" replace>
            {isResetSuccessful ? "Login Now" : "Back to Login"}
          </Link>
        </p>
      </div>
    </div>
  );
}

export default ResetPassword;
