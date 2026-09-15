import { ReceiptText } from "lucide-react";

const charges = [
  "₹0 brokerage on equity delivery trades.",
  "Flat ₹20 or 0.03% per executed intraday order, whichever is lower.",
  "Flat ₹20 brokerage per executed futures and options order.",
  "Direct mutual fund investments are commission-free.",
  "Applicable taxes and statutory exchange charges are displayed before you trade.",
  "No hidden fees — costs are made clear before placing an order.",
];

const Brokerage = () => (
  <section className="section-space bg-white">
    <div className="container">
      <div className="row align-items-start g-4">
        <div className="col-lg-7">
          <p className="section-kicker">Brokerage</p>
          <h2 className="section-title mb-3">Clear terms, clear decisions.</h2>
          <p className="section-copy mb-0">
            We keep our pricing easy to understand, so you can see what applies
            to your order before you proceed.
          </p>
        </div>
        <div className="col-lg-5">
          <article className="charges-card">
            <div className="d-flex align-items-center gap-2 mb-3">
              <span className="feature-icon">
                <ReceiptText size={20} />
              </span>
              <h3 className="h5 fw-bold mb-0">Brokerage &amp; charges</h3>
            </div>
            <ul className="charges-list">
              {charges.map((charge) => (
                <li key={charge}>{charge}</li>
              ))}
            </ul>
          </article>
        </div>
      </div>
    </div>
  </section>
);

export default Brokerage;
