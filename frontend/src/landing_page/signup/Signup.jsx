
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api/api";
import AuthCard from "../auth/AuthCard";
import { Link } from "react-router-dom";

function Signup() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.email.trim() || !formData.password) {
      setError("Name, email and password are required.");
      return;
    }
    setError("");
    setLoading(true);

    try {
      await api.post("/auth/signup", { name: formData.name.trim(), email: formData.email.trim(), password: formData.password });

      // Signup successful → go to OTP verification
      navigate("/verify-signup-otp", {
        state: {
          email: formData.email,
        },
      });
    } catch (error) {
      setError(
        error.response?.data?.message || "Signup failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return <AuthCard title="Create your trading account" subtitle="Start with a secure email verification.">
    {error && <div className="alert alert-danger" role="alert">{error}</div>}
    <form onSubmit={handleSubmit} noValidate>
      <div className="mb-3"><label className="form-label" htmlFor="name">Name</label><input id="name" className="form-control" type="text" name="name" value={formData.name} onChange={handleChange} required /></div>
      <div className="mb-3"><label className="form-label" htmlFor="email">Email</label><input id="email" className="form-control" type="email" name="email" autoComplete="email" value={formData.email} onChange={handleChange} required /></div>
      <div className="mb-4"><label className="form-label" htmlFor="password">Password</label><input id="password" className="form-control" type="password" name="password" autoComplete="new-password" minLength="8" value={formData.password} onChange={handleChange} required /></div>
      <button className="btn btn-primary w-100" type="submit" disabled={loading}>{loading ? "Creating account…" : "Sign Up"}</button>
    </form>
    <p className="text-center text-secondary mb-0 mt-4">Already registered? <Link to="/login">Log in</Link></p>
  </AuthCard>;
}

export default Signup;
