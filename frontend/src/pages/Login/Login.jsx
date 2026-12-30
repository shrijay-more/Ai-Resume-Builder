import "./Login.css";
import API from "../../services/api.js";
import { useNavigate, useLocation, Link } from "react-router-dom";
import useAuth from "../../context/useAuth.js";
import { useState } from "react";
import GoogleAuth from "../../components/GoogleAuth/GoogleAuth.jsx";
import getRedirectPath from "../../utils/getRedirectPath.js";
function Login() {
  const { login, sessionMessage } = useAuth();
  const [rememberMe, setRememberMe] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    try {
      setLoading(true);
      const response = await API.post("/auth/login", {
        email,
        password,
      });
      const { token, user } = response.data;
      login(token, user, rememberMe);

      navigate(getRedirectPath(location), {
        replace: true,
      });
    } catch (error) {
      setError(
        error.response?.data?.message ||
          "Login failed. Please check your credentials",
      );
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="login-page">
      {/*Left side - login form*/}
      <div className="login-container">
        <div className="login-header">
          <h2>ResumeCraft</h2>
          <p>Welcome back! Please login to your account</p>
        </div>
        {sessionMessage && (
          <p className="login-session-message" role="alert">
            {sessionMessage}
          </p>
        )}
        <form className="login-form" onSubmit={handleLogin}>
          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="Enter your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <div className="password-label">
              <label htmlFor="password">Password</label>
              <Link
                to="/forgot-password"
                state={{
                  openedFromLogin: true,
                  loginState: location.state,
                }}
              >
                Forgot Password?
              </Link>
            </div>
            <div className="password-input">
              <input
                type={showPassword ? "text" : "password"}
                id="password"
                name="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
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
              <input
                type="checkbox"
                name="rememberMe"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
              />
              Remember Me
            </label>
          </div>

          {error && <p className="form-error">{error}</p>}

          <button type="submit" className="login-submit-btn" disabled={loading}>
            {loading ? "Logging in..." : "Login"}
          </button>
          <div className="login-divider">
            <span>OR</span>
          </div>
          <GoogleAuth rememberMe={rememberMe} />
        </form>
        <p className="register-link">
          Don't have an account?{" "}
          <Link to="/register" replace state={location.state}>
            Create Account
          </Link>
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
