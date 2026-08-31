import OpenAccount from "../OpenAccount"

function Hero() {
  return (
    <div className="container">


      <div className="row py-5 mt-5  text-center justify-content-center">
        <div className="col-md-8">
          <h1 className="display-5 fw-bold mb-3">
            Simple & Transparent Pricing
          </h1>

          <p className="fs-5 text-muted mb-4">
            Trade and invest with clear pricing, zero hidden charges, and
            competitive brokerage on every order.
          </p>
        </div>
      </div>

      {/* Pricing Features */}
      <div className="row text-center py-5 mt-4 g-5">

        {/* Equity */}
        <div className="col-lg-4 col-md-6">
          <div className="px-4">
            <img
              src="media/pricingEquity.svg"
              alt="Equity investment"
              className="img-fluid mb-4"
              style={{ height: "120px" }}
            />

            <h2 className="fs-4 fw-semibold mb-3">
              ₹0 Equity Delivery
            </h2>

            <p className="text-muted lh-lg">
              Invest in stocks for the long term with zero brokerage on
              equity delivery orders.
            </p>
          </div>
        </div>

        {/* Intraday */}
        <div className="col-lg-4 col-md-6">
          <div className="px-4">
            <img
              src="media/intradayTrades.svg"
              alt="Intraday trading"
              className="img-fluid mb-4"
              style={{ height: "120px" }}
            />

            <h2 className="fs-4 fw-semibold mb-3">
              Flat ₹20 Intraday
            </h2>

            <p className="text-muted lh-lg">
              Trade intraday and F&O with a simple flat ₹20 brokerage per
              executed order.
            </p>
          </div>
        </div>

        {/* Mutual Funds */}
        <div className="col-lg-4 col-md-6">
          <div className="px-4">
            <img
              src="media/pricing0.svg"
              alt="Mutual fund investment"
              className="img-fluid mb-4"
              style={{ height: "120px" }}
            />

            <h2 className="fs-4 fw-semibold mb-3">
              ₹0 Direct Mutual Funds
            </h2>

            <p className="text-muted lh-lg">
              Invest in direct mutual funds with zero commission and keep
              more of your investment returns.
            </p>
          </div>
        </div>

      </div>
      <OpenAccount/>
    </div>
  );
}

export default Hero;