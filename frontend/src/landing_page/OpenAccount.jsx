import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
const OpenAccount = () => (
  <section className="container section-space">
    <div className="landing-cta text-center px-4 py-5 p-md-5">
      <p className="section-kicker text-white-50">Your next step</p>
      <h2
        className="section-title text-white mx-auto mb-3"
        style={{ maxWidth: "14ch" }}
      >
        Open an Alpha account in minutes.
      </h2>
      <p className="text-white-50 mx-auto mb-4" style={{ maxWidth: "33rem" }}>
        Create your account, verify your email, and take control of your
        portfolio from one secure dashboard.
      </p>
      <Link
        className="btn btn-light auth-submit px-4 d-inline-flex align-items-center gap-2"
        to="/signup"
      >
        Create account <ArrowRight size={17} />
      </Link>
    </div>
  </section>
);
export default OpenAccount;
