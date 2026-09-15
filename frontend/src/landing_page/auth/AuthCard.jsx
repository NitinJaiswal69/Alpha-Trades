import { ChartNoAxesCombined, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";

const AuthCard = ({ title, subtitle, children }) => (
  <main className="auth-page">
    <section className="auth-frame">
      <aside className="auth-visual">
        <Link
          to="/"
          className="d-flex align-items-center gap-2 text-white text-decoration-none"
        >
          <span className="brand-mark bg-white text-dark">A</span>
          <span className="brand-name">Alpha</span>
        </Link>
        <div>
          <p
            className="small text-white-50 text-uppercase fw-bold mb-2"
            style={{ letterSpacing: ".1em" }}
          >
            Invest with clarity
          </p>
          <h2 className="display-6 fw-bold" style={{ letterSpacing: "-.06em" }}>
            Your portfolio, without the noise.
          </h2>
          <p className="text-white-50 mb-4">
            A secure workspace for the decisions that shape your future.
          </p>
          <div className="d-flex align-items-center gap-2 small">
            <ShieldCheck size={17} className="text-info" /> Protected with email
            verification
          </div>
        </div>
        <img
          src="/media/signup.png"
          alt="Alpha investment products on desktop and mobile"
        />
        <div className="small text-white-50 d-flex align-items-center gap-2">
          <ChartNoAxesCombined size={16} /> See your money in one place
        </div>
      </aside>
      <div className="auth-content">
        <div className="auth-form">
          <p className="section-kicker mb-2">Alpha account</p>
          <h1 className="h2 fw-bold mb-2">{title}</h1>
          {subtitle && <p className="text-secondary mb-4">{subtitle}</p>}
          {children}
        </div>
      </div>
    </section>
  </main>
);
export default AuthCard;
