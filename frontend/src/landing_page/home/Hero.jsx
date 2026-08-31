

function Hero() {
  return (
    <section className="container py-5">
      <div className="row justify-content-center text-center">
        <div className="col-12 col-md-10 col-lg-8">
          {/* Hero Image */}
          <div className="mb-4">
            <img
              src="media/homeHero.png"
              alt="Investment platform dashboard preview"
              className="img-fluid mb-3"
              style={{ maxHeight: "380px", objectFit: "contain" }}
            />
          </div>

          {/* Headline */}
          <h1 className="display-4 fw-bold text-dark mb-3 tracking-tight">
            Invest in everything
          </h1>

          {/* Subtitle */}
          <p className="lead text-secondary mb-4 mx-auto" style={{ maxWidth: "560px" }}>
            Online platform to invest in stocks, derivatives, mutual funds, and more.
          </p>

          {/* Action Button */}
          <button
            type="button"
            className="btn btn-primary btn-lg px-4 py-2.5 fw-semibold shadow-sm"
          >
            Signup Now
          </button>
        </div>
      </div>
    </section>
  );
}

export default Hero;