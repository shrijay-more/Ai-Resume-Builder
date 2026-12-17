import { useState } from "react";
import "./ResetPassword.css";

function ResetPassword() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  return (
    <div className="reset-password-page">

      <div className="reset-password-container">

        <div className="reset-password-header">
          <h2>ResumeCraft</h2>
          <h1>Create a New Password</h1>
          <p>
            Choose a strong password for your account.
            Make sure you can remember it.
          </p>
        </div>

        <form className="reset-password-form">

          <div className="form-group">
            <label htmlFor="newPassword">New Password</label>

            <div className="password-input">
              <input
                type={showPassword ? "text" : "password"}
                id="newPassword"
                name="newPassword"
                placeholder="Enter your new password"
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
            <label htmlFor="confirmNewPassword">
              Confirm New Password
            </label>

            <div className="password-input">
              <input
                type={showConfirmPassword ? "text" : "password"}
                id="confirmNewPassword"
                name="confirmNewPassword"
                placeholder="Confirm your new password"
                required
              />

              <button
                type="button"
                onClick={() =>
                  setShowConfirmPassword(!showConfirmPassword)
                }
              >
                {showConfirmPassword ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          <button type="submit" className="reset-password-btn">
            Reset Password
          </button>

        </form>

        <p className="back-to-login">
          Remember your password? <a href="/login">Back to Login</a>
        </p>

      </div>

    </div>
  );
}

export default ResetPassword;
