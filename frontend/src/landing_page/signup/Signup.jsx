import { ArrowLeft, Eye, EyeOff, LoaderCircle } from "lucide-react";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../../api/api";
import AuthCard from "../auth/AuthCard";

const Signup = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.password) {
      setError("Name, email and password are required.");
      return;
    }
    setError("");
    setLoading(true);
    try {
      await api.post("/auth/signup", {
        name: formData.name.trim(),
        email: formData.email.trim(),
        password: formData.password,
      });
      navigate("/verify-signup-otp", {
        state: { email: formData.email.trim() },
      });
    } catch (requestError) {
      setError(
        requestError.response?.data?.message ||
          "Unable to create your account.",
      );
    } finally {
      setLoading(false);
    }
  };
  return (
    <AuthCard
      title="Create your account"
      subtitle="Get started with a secure, verified Alpha account."
    >
      <form onSubmit={handleSubmit} noValidate>
        {error && (
          <div className="alert alert-danger auth-alert" role="alert">
            {error}
          </div>
        )}
        <div className="mb-3">
          <label className="form-label" htmlFor="name">
            Full name
          </label>
          <input
            id="name"
            className="form-control"
            type="text"
            name="name"
            autoComplete="name"
            placeholder="Your name"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>
        <div className="mb-3">
          <label className="form-label" htmlFor="email">
            Email address
          </label>
          <input
            id="email"
            className="form-control"
            type="email"
            name="email"
            autoComplete="email"
            placeholder="you@example.com"
            value={formData.email}
            onChange={handleChange}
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
            name="password"
            autoComplete="new-password"
            placeholder="At least 8 characters"
            minLength="8"
            value={formData.password}
            onChange={handleChange}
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
          type="submit"
          disabled={loading}
        >
          {loading ? (
            <>
              <LoaderCircle className="me-2 spin" size={17} />
              Creating account…
            </>
          ) : (
            "Create account"
          )}
        </button>
      </form>
      <p className="text-center text-secondary small mb-0 mt-4">
        Already have an account?{" "}
        <Link className="text-primary fw-semibold" to="/login">
          Log in
        </Link>
      </p>
      <button
        type="button"
        className="btn btn-link text-secondary text-decoration-none small mt-2 px-0 d-inline-flex align-items-center gap-1"
        onClick={() => navigate("/login")}
      >
        <ArrowLeft size={16} /> Back to login
      </button>
    </AuthCard>
  );
};
export default Signup;
