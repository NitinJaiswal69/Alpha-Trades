import { ArrowRight, Check } from "lucide-react";
import { Link } from "react-router-dom";
const Pricing = () => (
  <section className="section-space">
    <div className="container">
      <div className="pricing-panel p-4 p-md-5">
        <div className="row align-items-center g-5">
          <div className="col-lg-6">
            <p className="section-kicker text-white-50">
              Straightforward pricing
            </p>
            <h2 className="section-title text-white mb-3">
              The price should never be a surprise.
            </h2>
            <p className="text-white-50 mb-4">
              Transparent, simple fees that leave more of your money working for
              you.
            </p>
            <Link
              to="/pricing"
              className="btn btn-light auth-submit d-inline-flex align-items-center gap-2"
            >
              View pricing <ArrowRight size={17} />
            </Link>
          </div>
          <div className="col-lg-5 ms-auto">
            <div className="d-grid gap-3">
              <div className="d-flex gap-3 align-items-center">
                <strong className="price-number">₹0</strong>
                <span className="text-white-50">
                  Equity delivery and direct mutual funds
                </span>
              </div>
              <div className="border-top border-white border-opacity-25" />
              <div className="d-flex gap-3 align-items-center">
                <strong className="price-number">₹20</strong>
                <span className="text-white-50">
                  Flat fee for intraday and F&amp;O orders
                </span>
              </div>
              <div className="small d-flex align-items-center gap-2 text-white-50">
                <Check size={15} /> No hidden account fees
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);
export default Pricing;
