import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../../api/api";
import AuthCard from "./AuthCard";

const Login = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!formData.email.trim() || !formData.password) {
      setError("Email and password are required.");
      return;
    }

    setLoading(true);
    setError("");
    try {
      await api.post("/auth/login", formData);
      navigate("/verify-login-otp", { state: { email: formData.email.trim() } });
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Unable to start login.");
    } finally {
      setLoading(false);
    }
  };

  return <AuthCard title="Welcome back" subtitle="Sign in to access your trading dashboard.">
    {error && <div className="alert alert-danger" role="alert">{error}</div>}
    <form onSubmit={handleSubmit} noValidate>
      <div className="mb-3"><label className="form-label" htmlFor="email">Email</label><input id="email" className="form-control" type="email" autoComplete="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} required /></div>
      <div className="mb-4"><label className="form-label" htmlFor="password">Password</label><input id="password" className="form-control" type="password" autoComplete="current-password" value={formData.password} onChange={(e) => setFormData({ ...formData, password: e.target.value })} required /></div>
      <button className="btn btn-primary w-100" disabled={loading}>{loading ? "Sending OTP…" : "Continue"}</button>
    </form>
    <p className="text-center text-secondary mb-0 mt-4">New to the platform? <Link to="/signup">Create an account</Link></p>
  </AuthCard>;
};

export default Login;
