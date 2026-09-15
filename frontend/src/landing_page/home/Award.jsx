import { BadgeCheck } from "lucide-react";

const offerings = [
  "Stocks & IPOs",
  "Direct mutual funds",
  "Futures & options",
  "Commodity derivatives",
  "Currency derivatives",
  "Bonds & government securities",
];
const Award = () => (
  <section className="section-space">
    <div className="container">
      <div className="row align-items-center g-5">
        <div className="col-lg-6">
          <div className="awards-visual">
            <img
              src="/media/largestBroker.svg"
              alt="Alpha investing product ecosystem"
              className="img-fluid"
            />
          </div>
        </div>
        <div className="col-lg-5">
          <p className="section-kicker">Made for investors</p>
          <h2 className="section-title mb-3">
            Every market, in one focused platform.
          </h2>
          <p className="section-copy mb-4">
            Explore the instruments that fit your financial goals from an
            experience designed to stay clear and useful.
          </p>
          <div className="row row-cols-1 row-cols-sm-2 g-2">
            {offerings.map((item) => (
              <div
                className="col d-flex align-items-center gap-2 small fw-semibold"
                key={item}
              >
                <BadgeCheck size={17} className="text-primary" />
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default Award;
