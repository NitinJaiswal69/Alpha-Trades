import { Eye, EyeOff, LoaderCircle } from "lucide-react";
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import api from "../../api/api";
import AuthCard from "./AuthCard";

const Login = () => {
  const location = useLocation();
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!formData.email.trim() || !formData.password) {
      setError("Email and password are required.");
      return;
    }
    setLoading(true);
    setError("");
    try {
      const response = await api.post("/auth/login", {
        email: formData.email.trim(),
        password: formData.password,
      });
      const token = response.data?.token;

      if (!token) {
        throw new Error(
          "Login completed without a session token. Deploy the latest backend, then try again.",
        );
      }

      const dashboardUrl = new URL(
        import.meta.env.VITE_DASHBOARD_URL || "http://localhost:5174/",
      );
      dashboardUrl.hash = new URLSearchParams({ token }).toString();
      window.location.replace(dashboardUrl.href);
    } catch (requestError) {
      setError(
        requestError.response?.data?.message ||
          requestError.message ||
          "Unable to start login.",
      );
    } finally {
      setLoading(false);
    }
  };
  return (
    <AuthCard
      title="Welcome back"
      subtitle="Sign in to continue to your trading dashboard."
    >
      {location.state?.message && (
        <div className="alert alert-success auth-alert" role="status">
          {location.state.message}
        </div>
      )}
      <form onSubmit={handleSubmit} noValidate>
        {error && (
          <div className="alert alert-danger auth-alert" role="alert">
            {error}
          </div>
        )}
        <div className="mb-3">
          <label className="form-label" htmlFor="email">
            Email address
          </label>
          <input
            id="email"
            className="form-control"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            value={formData.email}
            onChange={(e) =>
              setFormData({ ...formData, email: e.target.value })
            }
            required
          />
        </div>
        <div className="mb-4 position-relative">
          <label className="form-label" htmlFor="password">
            Password
          </label>
          <input
            id="password"
            className="form-control pe-5"
            type={showPassword ? "text" : "password"}
            autoComplete="current-password"
            placeholder="Your password"
            value={formData.password}
            onChange={(e) =>
              setFormData({ ...formData, password: e.target.value })
            }
            required
          />
          <button
            type="button"
            className="btn btn-sm password-toggle"
            aria-label={showPassword ? "Hide password" : "Show password"}
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </div>
        <button
          className="btn btn-primary auth-submit w-100"
          disabled={loading}
        >
          {loading ? (
            <>
              <LoaderCircle className="me-2 spin" size={17} />
              Signing in…
            </>
          ) : (
            "Continue"
          )}
        </button>
      </form>
      <p className="text-center text-secondary small mb-0 mt-4">
        New to Alpha?{" "}
        <Link className="text-primary fw-semibold" to="/signup">
          Create an account
        </Link>
      </p>
    </AuthCard>
  );
};
export default Login;
