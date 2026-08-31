
import { ArrowRight } from 'lucide-react';

function Stats() {
  return (
    <section className="container my-5 py-4">
      <div className="row align-items-center g-6">
        {/* Left Column: Text Content */}
        <div className="col-12 col-md-6 ">
          <h2 className="fw-bold mb-6 pb-5 display-6">Trust with confidence</h2>

          <div className="pe-md-3 ">
            <div>
              <h3 className="fw-bold fs-5 text-dark mb-2">Customer-first always</h3>
              <p className="text-secondary mb-4 lh-base">
                That's why 1.3+ crore customers trust Alpha with &#8377;3.5+ lakh
                crores worth of equity investments.
              </p>
            </div>

            <div>
              <h3 className="fw-bold fs-5 text-dark mb-2 ">No spam or push notifications</h3>
              <p className="text-secondary mb-4 lh-base">
                No annoying alerts or push notifications. High quality apps that
                you can use at your pace, the way you like.
              </p>
            </div>

            <div>
              <h3 className="fw-bold fs-5 text-dark mb-2">The Alpha universe</h3>
              <p className="text-secondary mb-4 lh-base">
                Not just an app, but a whole ecosystem. Our investments in 30+
                fintech startups offer you tailored services specific to your
                needs.
              </p>
            </div>

            <div>
              <h3 className="fw-bold fs-5 text-dark mb-2">Do better with money</h3>
              <p className="text-secondary mb-4 lh-base">
                With initiatives like Varsity and TradingQ&A, we are committed to
                helping you learn and make informed financial decisions.
              </p>
            </div>
          </div>
        </div>

        {/* Right Column: Illustration & Action Links */}
        <div className="col-12 col-md-6 text-center">
          <img
            src="media/ecosystem.png"
            alt="Alpha product ecosystem"
            className="img-fluid d-block mx-auto mb-4"
            style={{ maxWidth: "90%", height: "auto" }}
          />

          {/* Links Row */}
          <div className="d-flex justify-content-center gap-4">
            <a href="#ecosystem" className="text-decoration-none fw-semibold">
              Explore our products <ArrowRight />
            </a>
            <a href="#demo" className="text-decoration-none fw-semibold">
              Try Kite demo <ArrowRight />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Stats;