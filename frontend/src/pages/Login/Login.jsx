import "./Login.css";
import { useState } from "react";

function Login() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="login-page">
      {/*Left side - login form*/}
      <div className="login-container">
        <div className="login-header">
          <h2>ResumeCraft</h2>
          <p>Welcome back! Please login to your account</p>
        </div>
        <form className="login-form">
          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="Enter your email address"
              required
            />
          </div>

          <div className="form-group">
            <div className="password-label">
              <label htmlFor="password">Password</label>
              <a href="/forgot-password">Forgot Password?</a>
            </div>
            <div className="password-input">
              <input
                type={showPassword ? "text" : "password"}
                id="password"
                name="password"
                placeholder="Enter your password"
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

          <div className="login-options">
            <label className="remember-me">
              <input type="checkbox" name="rememberMe"/>
                Remember Me
            </label>
          </div>

          <button type="submit" className="login-submit-btn">
            Login
          </button>
          <div className="login-divider">
            <span>OR</span>
          </div>
          <button type="button" className="google-login-btn">
            <span>G</span>
            Continue with Google
          </button>
        </form>
        <p className="register-link">
          Don't have an account? <a href="/register">Create Account</a>
        </p>
      </div>
      <div className="login-banner">
        <h1>Your Career Journey Starts Here.</h1>
        <p>
          Create professional resumes, showcase your skills, and make your next
          career move with confidence.
        </p>
      </div>
    </div>
  );
}
export default Login;
