import "./ForgotPassword.css";

function ForgotPassword() {
  return (
    <div className="forgot-password-page">
      <div className="forgot-password-container">
        <div className="forgot-password-header">
          <h2>ResumeCraft</h2>
          <h1>Forgot Your Password?</h1>
          <p>
            No worries! Enter your registered email address and we'll send you a
            link to reset your password.
          </p>
        </div>
        <form className="forgot-password-form">
          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="Enter your registered email"
              required
            />
          </div>
          <button type="submit" className="forgot-password-btn">
            Send Reset Link
          </button>
        </form>
        <p className="back-to-login">
          Remember your password? <a href="/login">Back to Login</a>
        </p>
      </div>
    </div>
  );
}

export default ForgotPassword;
