function Awards() {
  return (
    <section className="container my-5 py-4">
      <div className="row align-items-center g-4">
        {/* Left Hero Image */}
        <div className="col-6 p-5">
          <img
            src="media/largestBroker.svg"
            alt="Largest Broker Illustration"
            className="img-fluid"
            style={{ maxHeight: "380px" }}
          />
        </div>

        {/* Right Content */}
        <div className="col-6 p-5 mt-5">
          <h1 className="fw-bold mb-3">Largest stock broker in India</h1>

          {/* Updated Paragraph */}
          <p className="text-muted fs-6 mb-4">
            Trusted by millions of investors accounting for 15% of India's daily
            retail trades in:
          </p>

          {/* Offerings Grid */}
          <div className="row mb-4">
            <div className="col-6">
              <ul className="list-unstyled lh-lg text-secondary">
                <li className="d-flex align-items-center mb-1">
                  <span className="me-2 text-primary">•</span> Futures and
                  Options
                </li>
                <li className="d-flex align-items-center mb-1">
                  <span className="me-2 text-primary">•</span> Commodity
                  derivatives
                </li>
                <li className="d-flex align-items-center mb-1">
                  <span className="me-2 text-primary">•</span> Currency
                  derivatives
                </li>
              </ul>
            </div>

            <div className="col-6">
              <ul className="list-unstyled lh-lg text-secondary">
                <li className="d-flex align-items-center mb-1">
                  <span className="me-2 text-primary">•</span> Stocks & IPOs
                </li>
                <li className="d-flex align-items-center mb-1">
                  <span className="me-2 text-primary">•</span> Direct mutual
                  funds
                </li>
                <li className="d-flex align-items-center mb-1">
                  <span className="me-2 text-primary">•</span> Bonds & Govt.
                  Securities
                </li>
              </ul>
            </div>
          </div>

          {/* Press Logos Footer */}
          <div className="mt-4 pt-2">
            <img
              src="media/pressLogos.png"
              alt="Press logos"
              className="img-fluid"
              style={{ maxWidth: "90%", opacity: 0.85 }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Awards;
