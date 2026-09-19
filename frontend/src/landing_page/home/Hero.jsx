import { ArrowRight, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";

const Hero = () => (
  <section className="hero-section">
    <div className="container">
      <div className="row align-items-center g-5">
        <div className="col-lg-6">
          <div className="hero-kicker d-flex align-items-center gap-2 mb-3">
            <ShieldCheck size={15} /> Built for thoughtful investors
          </div>
          <h1 className="hero-heading mb-4 fade-up">Make every move count.</h1>
          <p className="hero-copy mb-4 fade-up delay-1">
            One calm, secure space to invest, track your portfolio, and act on
            the opportunities that matter to you.
          </p>
          <div className="hero-actions d-flex flex-wrap fade-up delay-2">
            <Link
              className="btn btn-primary auth-submit hero-action d-inline-flex align-items-center gap-2"
              to="/signup"
            >
              Start investing <ArrowRight size={17} />
            </Link>
            <Link
              className="btn btn-light border auth-submit hero-action hero-secondary-action"
              to="/product"
            >
              Explore products
            </Link>
          </div>
          <div className="row row-cols-3 mt-5 pt-2 g-2 fade-up delay-2">
            <div className="col hero-stat">
              <strong>₹0</strong>
              <small className="d-block text-secondary">Equity delivery</small>
            </div>
            <div className="col hero-stat">
              <strong>24/7</strong>
              <small className="d-block text-secondary">
                Portfolio visibility
              </small>
            </div>
            <div className="col hero-stat">
              <strong>Secure</strong>
              <small className="d-block text-secondary">Secure login</small>
            </div>
          </div>
        </div>
        <div className="col-lg-6">
          <div className="hero-visual">
            <img
              src="/media/homeHero.png"
              className="img-fluid"
              alt="Alpha portfolio dashboard on desktop and mobile"
            />
          </div>
        </div>
      </div>
    </div>
  </section>
);
export default Hero;
