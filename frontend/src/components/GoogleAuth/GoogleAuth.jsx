import { useState } from "react";
import { GoogleLogin } from "@react-oauth/google";
import { useNavigate, useLocation } from "react-router-dom";
import useAuth from "../../context/useAuth.js";
import API from "../../services/api.js";
import "./GoogleAuth.css";
import getRedirectPath from "../../utils/getRedirectPath.js";

function GoogleAuth({ rememberMe = false }) {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleGoogleSuccess = async (credentialResponse) => {
    setError("");
    const idToken = credentialResponse.credential;
    if (!idToken) {
      setError("Unable to retrieve google credentials");
      return;
    }

    try {
      setLoading(true);
      const response = await API.post("/auth/google", {
        idToken,
      });
      const { token, user } = response.data;
      login(token, user, rememberMe);
      navigate(getRedirectPath(location), {
        replace: true,
      });
    } catch (error) {
      setError(
        error.response?.data?.message ||
          "Google authentication failed. Please try again",
      );
      return;
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleError = () => {
    setError("Google sign-in failed. Please try again.");
  };

  return (
    <div className="google-auth-container">
      {loading ? (
        <p className="google-auth-loading">Signing in with Google...</p>
      ) : (
        <GoogleLogin
          onSuccess={handleGoogleSuccess}
          onError={handleGoogleError}
          theme="outline"
          size="large"
          shape="rectangular"
          text="continue_with"
          logo_alignment="left"
          width="300"
        />
      )}
      {error && (
        <p className="google-auth-error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

export default GoogleAuth;
