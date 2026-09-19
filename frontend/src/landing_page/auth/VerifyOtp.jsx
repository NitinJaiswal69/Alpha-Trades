import { ArrowLeft, LoaderCircle, MailCheck } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import api from "../../api/api";
import AuthCard from "./AuthCard";
const dashboardUrl =
  import.meta.env.VITE_DASHBOARD_URL || "http://localhost:5174/";
const VerifyOtp = ({ login }) => {
  const location = useLocation();
  const inputRef = useRef(null);
  const email = location.state?.email || "";
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  useEffect(() => inputRef.current?.focus(), []);
  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!email) {
      setError("Your email is missing. Please start again.");
      return;
    }
    if (!/^\d{6}$/.test(otp)) {
      setError("Enter the six-digit code from your email.");
      return;
    }
    setLoading(true);
    setError("");
    try {
      const response = await api.post(login ? "/auth/verify-login-otp" : "/auth/verify-otp", {
        email,
        otp,
      });
      const redirectUrl = new URL(dashboardUrl);
      redirectUrl.hash = new URLSearchParams({ token: response.data.token }).toString();
      window.location.assign(redirectUrl.href);
    } catch (requestError) {
      setError(
        requestError.response?.data?.message || "OTP verification failed.",
      );
    } finally {
      setLoading(false);
    }
  };
  const backPath = login ? "/login" : "/signup";
  return (
    <AuthCard
      title={login ? "Verify your login" : "Verify your email"}
      subtitle={
        email
          ? `We sent a six-digit code to ${email}.`
          : "Enter the one-time password we sent you."
      }
    >
      <form onSubmit={handleSubmit} noValidate>
        {error && (
          <div className="alert alert-danger auth-alert" role="alert">
            {error}
          </div>
        )}
        <div className="text-center py-2 mb-3">
          <span className="feature-icon mx-auto mb-3">
            <MailCheck size={22} />
          </span>
          <p className="small text-secondary mb-0">
            Codes expire after 5 minutes.
          </p>
        </div>
        <label className="form-label" htmlFor="otp">
          Verification code
        </label>
        <input
          ref={inputRef}
          id="otp"
          className="form-control otp-input text-center mb-4"
          inputMode="numeric"
          autoComplete="one-time-code"
          placeholder="000000"
          maxLength="6"
          value={otp}
          onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
          onPaste={(e) =>
            setOtp(
              e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6),
            )
          }
          required
        />
        <button
          className="btn btn-primary auth-submit w-100"
          disabled={loading}
        >
          {loading ? (
            <>
              <LoaderCircle className="me-2 spin" size={17} />
              Verifying…
            </>
          ) : login ? (
            "Verify & continue"
          ) : (
            "Verify email"
          )}
        </button>
      </form>
      <Link
        className="btn btn-link text-secondary text-decoration-none small mt-3 px-0 d-inline-flex align-items-center gap-1"
        to={backPath}
      >
        <ArrowLeft size={16} /> Back
      </Link>
    </AuthCard>
  );
};
export const VerifySignupOtp = () => <VerifyOtp login={false} />;
export const VerifyLoginOtp = () => <VerifyOtp login />;
