function Hero() {
  return (
    <div className="container py-5">

      {/* Intro Section */}
      <div className="row justify-content-center text-center my-4">
        <div className="col-lg-9">

          <h1 className="display-5 fw-bold mb-4">
            Our platform is designed to make{" "}
            <span className="text-primary">trading simple, fast,</span>{" "}
            and accessible.
          </h1>

          <p className="lead text-secondary lh-lg mb-4">
            We provide users with powerful tools, real-time market insights,
            and an intuitive interface to help them make informed trading
            decisions.
          </p>

          <div>
            <span className="badge text-bg-primary rounded-pill px-3 py-2 me-2">
              Real-Time Insights
            </span>

            <span className="badge text-bg-dark border rounded-pill px-3 py-2 me-2">
              Powerful Tools
            </span>

            <span className="badge text-bg-dark border rounded-pill px-3 py-2">
              Easy to Use
            </span>
          </div>

        </div>
      </div>

      {/* Mission & Vision */}
      <div className="row mt-5 pt-5 border-top">

        <div className="col-12 col-md-6 pe-md-5">
          <h3 className="fw-bold mb-3">
            Our Mission
          </h3>

          <p className="text-secondary lh-lg">
            Our mission is to make trading simple, accessible, and
            understandable for everyone. Financial markets can often feel
            complicated, especially for beginners who are trying to understand
            charts, market movements, investment strategies, and risk
            management. Our platform is designed to bring these important tools
            together in one place through a clean, intuitive, and easy-to-use
            interface.
          </p>

          <p className="text-secondary lh-lg">
            We aim to provide traders with useful market information, powerful
            analytical tools, real-time insights, and a smooth trading
            experience. Instead of overwhelming users with unnecessary
            complexity, we focus on providing the information and features they
            need to analyze the market, discover opportunities, and make
            informed decisions.
          </p>
        </div>

        <div className="col-12 col-md-6 ps-md-5 mt-5 mt-md-0">
          <h3 className="fw-bold mb-3">
            Our Vision
          </h3>

          <p className="text-secondary lh-lg">
            Our vision is to build a modern and reliable trading platform that
            empowers people to take greater control of their financial journey.
            We believe technology can make financial markets more accessible by
            providing users with better tools, meaningful insights, and a simple
            experience that allows them to focus on understanding the market.
          </p>

          <p className="text-secondary lh-lg">
            As the platform continues to grow, we aim to introduce smarter
            analytics, advanced portfolio management, improved market
            visualization, and intelligent features that can help users learn
            and improve their trading strategies.
          </p>
        </div>

      </div>

    </div>
  );
}

export default Hero;