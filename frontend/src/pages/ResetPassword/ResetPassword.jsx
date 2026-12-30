import { useState } from "react";
import "./ResetPassword.css";
import { useParams } from "react-router-dom";
import { CheckCircle2 } from "lucide-react";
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
  const [loading, setLoading] = useState(false);
  const [isResetSuccessful, setIsResetSuccessful] = useState(false);

  const handleResetPassword = async (e) => {
    e.preventDefault();

    if (isResetSuccessful || loading) return;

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

      setPassword("");
      setConfirmPassword("");
      setShowPassword(false);
      setShowConfirmPassword(false);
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

          {!isResetSuccessful && (
            <>
              <h1>Create a New Password</h1>

              <p>
                Choose a strong password for your account. Make sure you can
                remember it.
              </p>
            </>
          )}
        </div>

        {isResetSuccessful ? (
          <div className="reset-password-success" role="status">
            <div className="reset-password-success-icon">
              <CheckCircle2 size={36} aria-hidden="true" />
            </div>

            <h1>Password Reset Successful</h1>

            <p>Your password has been updated successfully.</p>

            <div className="reset-password-close-notice">
              You can now close this tab and log in with your new password.
            </div>
          </div>
        ) : (
          <form
            className="reset-password-form"
            onSubmit={handleResetPassword}
          >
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
                  disabled={loading}
                  required
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  disabled={loading}
                  aria-label={
                    showPassword ? "Hide password" : "Show password"
                  }
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="confirmNewPassword">
                Confirm New Password
              </label>

              <div className="password-input">
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  id="confirmNewPassword"
                  name="confirmNewPassword"
                  placeholder="Confirm your new password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  autoComplete="new-password"
                  disabled={loading}
                  required
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowConfirmPassword(!showConfirmPassword)
                  }
                  disabled={loading}
                  aria-label={
                    showConfirmPassword
                      ? "Hide confirmation password"
                      : "Show confirmation password"
                  }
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

            <button
              type="submit"
              className="reset-password-btn"
              disabled={loading}
              aria-busy={loading}
            >
              {loading ? "Resetting Password..." : "Reset Password"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

export default ResetPassword;