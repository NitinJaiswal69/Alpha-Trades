
import { ArrowRight } from "lucide-react";

function Pricing() {
  return (
    <section className="container my-5 py-4">
      <div className="row align-items-center g-4">
        {/* Left Column: Heading & Description */}
        <div className="col-12 col-md-5 col-lg-4">
          <h2 className="fw-bold mb-3 display-6">Unbeatable pricing</h2>
          <p className="text-secondary mb-4 lh-base">
            We pioneered the concept of discount broking and price transparency
            in India. Flat fees and no hidden charges.
          </p>
          <a
            href="#pricing"
            className="text-primary text-decoration-none fw-semibold d-inline-flex align-items-center gap-1"
          >
            See pricing <ArrowRight size={18} />
          </a>
        </div>

        {/* Spacer Column for Desktop */}
        <div className="d-none d-md-block col-md-1 col-lg-2"></div>

        {/* Right Column: Pricing Cards */}
        <div className="col-12 col-md-6">
          <div className="row g-3 text-center">
            {/* ₹0 Pricing Card */}
            <div className="col">
              <div className="border rounded p-4 h-100 d-flex flex-column justify-content-center bg-light-subtle">
                <h1 className="fw-bold display-5 text-dark mb-2">&#8377;0</h1>
                <p className="text-secondary small mb-0">
                  Free equity delivery and direct mutual funds
                </p>
              </div>
            </div>

            {/* ₹20 Pricing Card */}
            <div className="col">
              <div className="border rounded p-4 h-100 d-flex flex-column justify-content-center bg-light-subtle">
                <h1 className="fw-bold display-5 text-dark mb-2">&#8377;20</h1>
                <p className="text-secondary small mb-0">
                  Intraday and F&amp;O trades
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Pricing;