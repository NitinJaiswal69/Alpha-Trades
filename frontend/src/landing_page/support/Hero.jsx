import { Search, ArrowRight } from "lucide-react";

function Hero() {
  return (
    <div className="container border-bottom">
      <div className="text-center py-5 my-5">
        {/* Heading */}
        <h1 className="display-5 fw-bold mb-4">How Can We Help?</h1>

        <p className="fs-5 text-secondary mb-4">
          Find answers, resolve issues, and get the support you need for your
          trading account.
        </p>

        {/* Search */}
        <div className="row justify-content-center mb-5">
          <div className="col-lg-7 col-md-9">
            <div className="input-group input-group-lg">
              <span className="input-group-text bg-white">
                <Search size={20} />
              </span>

              <input
                type="text"
                className="form-control"
                placeholder="Search for a topic, issue or question..."
              />

              <button className="btn btn-primary px-4">Search</button>
            </div>
          </div>
        </div>

        {/* Quick Help */}
        <div className="row justify-content-center g-4">
          {/* Account */}
          <div className="col-lg-3 col-md-6">
            <div className="p-3">
              <h5 className="fw-semibold mb-2">Account & Profile</h5>

              <p className="text-muted mb-3">
                Manage your account, profile and verification.
              </p>

              <a href="#" className="text-decoration-none fw-semibold">
                Explore <ArrowRight size={16} />
              </a>
            </div>
          </div>

          {/* Trading */}
          <div className="col-lg-3 col-md-6">
            <div className="p-3">
              <h5 className="fw-semibold mb-2">Orders & Trading</h5>

              <p className="text-muted mb-3">
                Get help with orders, trades and positions.
              </p>

              <a href="#" className="text-decoration-none fw-semibold">
                Explore <ArrowRight size={16} />
              </a>
            </div>
          </div>

          {/* Payments */}
          <div className="col-lg-3 col-md-6">
            <div className="p-3">
              <h5 className="fw-semibold mb-2">Funds & Payments</h5>

              <p className="text-muted mb-3">
                Learn about deposits, withdrawals and payments.
              </p>

              <a href="#" className="text-decoration-none fw-semibold">
                Explore <ArrowRight size={16} />
              </a>
            </div>
          </div>

          {/* Technical */}
          <div className="col-lg-3 col-md-6">
            <div className="p-3">
              <h5 className="fw-semibold mb-2">Technical Support</h5>

              <p className="text-muted mb-3">
                Troubleshoot app, website and technical issues.
              </p>

              <a href="#" className="text-decoration-none fw-semibold">
                Explore <ArrowRight size={16} />
              </a>
            </div>
          </div>
        </div>

        {/* Create Ticket */}
        <div className="mt-5 pt-4">
          <p className="text-muted mb-0">
            Can't find what you're looking for? Create a support ticket 
          </p>
        </div>
      </div>
    </div>
  );
}

export default Hero;
