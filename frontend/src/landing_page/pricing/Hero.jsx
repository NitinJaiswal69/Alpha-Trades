import { CircleDollarSign } from "lucide-react";

const features = [
  [
    "/media/pricingEquity.svg",
    "₹0 equity delivery",
    "Invest for the long term without brokerage on equity delivery orders.",
  ],
  [
    "/media/intradayTrades.svg",
    "Flat ₹20 intraday",
    "Simple brokerage for intraday and F&O trades, with no surprises.",
  ],
  [
    "/media/pricing0.svg",
    "₹0 direct mutual funds",
    "Build a long-term portfolio without commission on direct funds.",
  ],
];

const Hero = () => (
  <>
    <section className="content-hero">
      <div className="container">
        <span className="hero-pill mb-3">
          <CircleDollarSign size={15} /> Simple pricing
        </span>
        <h1 className="section-title mb-4">Transparent fees. No fine print.</h1>
        <p className="content-hero-copy">
          Clear pricing lets you focus on your investing decisions. Know the
          cost before you place an order.
        </p>
      </div>
    </section>
    <section className="section-space pt-0">
      <div className="container">
        <div className="row g-3">
          {features.map(([image, title, copy]) => (
            <div className="col-md-4" key={title}>
              <article className="pricing-feature text-center">
                <img src={image} alt="" className="mb-4" />
                <h2 className="h5 fw-bold">{title}</h2>
                <p className="section-copy small mb-0">{copy}</p>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  </>
);

export default Hero;
