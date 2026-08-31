
import { ArrowRight } from "lucide-react";

function Education() {
  return (
    <section className="container my-5 py-4">
      <div className="row align-items-center g-5">
        {/* Left Column: Illustration */}
        <div className="col-12 col-md-6 text-center">
          <img
            src="media/education.svg"
            alt="Market education illustration"
            className="img-fluid"
            style={{ maxHeight: "360px" , width:"70%" }}
          />
        </div>

        {/* Right Column: Content */}
        <div className="col-12 col-md-6">
          <h2 className="fw-bold mb-3 display-6">
            Free and open market education
          </h2>

          <div className="mb-4">
            <p className="text-secondary lh-base mb-2">
              Varsity, the largest online stock market education book in the
              world covering everything from the basics to advanced trading.
            </p>
            <a
              href="/varsity"
              className="text-primary text-decoration-none fw-semibold d-inline-flex align-items-center gap-1"
            >
              Varsity <ArrowRight size={18} />
            </a>
          </div>

          <div>
            <p className="text-secondary lh-base mb-2">
              TradingQ&amp;A, the most active trading and investment community in
              India for all your market-related queries.
            </p>
            <a
              href="/tradingqna"
              className="text-primary text-decoration-none fw-semibold d-inline-flex align-items-center gap-1"
            >
              TradingQ&amp;A <ArrowRight size={18} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Education;