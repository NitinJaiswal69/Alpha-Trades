import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import api from "../../api/api";
import AuthCard from "./AuthCard";

const dashboardUrl = import.meta.env.VITE_DASHBOARD_URL || "http://localhost:5174/";

const VerifyOtp = ({ login }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const email = location.state?.email || "";
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!email) {
      setError("Your email is missing. Please start again.");
      return;
    }
    if (!/^\d{6}$/.test(otp)) {
      setError("Enter the six-digit OTP from your email.");
      return;
    }
    setLoading(true);
    setError("");
    try {
      await api.post(login ? "/auth/verify-login-otp" : "/auth/verify-otp", { email, otp });
      if (login) {
        window.location.assign(dashboardUrl);
      } else {
        navigate("/login", { replace: true, state: { email } });
      }
    } catch (requestError) {
      setError(requestError.response?.data?.message || "OTP verification failed.");
    } finally {
      setLoading(false);
    }
  };

  const title = login ? "Verify your login" : "Verify your email";
  return <AuthCard title={title} subtitle={email ? `We sent a one-time password to ${email}.` : "Enter the one-time password we sent you."}>
    {error && <div className="alert alert-danger" role="alert">{error}</div>}
    <form onSubmit={handleSubmit} noValidate>
      <label className="form-label" htmlFor="otp">One-time password</label>
      <input id="otp" className="form-control form-control-lg text-center letter-spacing mb-4" inputMode="numeric" autoComplete="one-time-code" maxLength="6" value={otp} onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))} required />
      <button className="btn btn-primary w-100" disabled={loading}>{loading ? "Verifying…" : "Verify OTP"}</button>
    </form>
    <p className="text-center text-secondary mb-0 mt-4"><Link to={login ? "/login" : "/signup"}>Start again</Link></p>
  </AuthCard>;
};

export const VerifySignupOtp = () => <VerifyOtp login={false} />;
export const VerifyLoginOtp = () => <VerifyOtp login />;
