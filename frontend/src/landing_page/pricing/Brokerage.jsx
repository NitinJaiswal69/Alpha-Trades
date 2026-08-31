function Brokerage() {
  return (
    <div className="container my-5 py-5">
      <div className="row align-items-start gx-5">

        {/* Brokerage Details */}
        <div className="col-lg-8 pe-lg-5">
          <h2 className="fw-semibold mb-4">
            Brokerage & Charges
          </h2>

          <ul className="text-muted lh-lg ps-4">
            <li className="mb-3">
              ₹0 brokerage on equity delivery trades.
            </li>

            <li className="mb-3">
              Flat ₹20 or 0.03% per executed order for intraday trades,
              whichever is lower.
            </li>

            <li className="mb-3">
              Flat ₹20 brokerage per executed order on futures and
              options trades.
            </li>

            <li className="mb-3">
              Direct mutual fund investments are completely
              commission-free.
            </li>

            <li className="mb-3">
              Applicable taxes, exchange charges, and statutory fees
              are charged as per regulations.
            </li>

            <li>
              No hidden charges — all applicable costs are clearly
              shown before placing an order.
            </li>
          </ul>
        </div>

        {/* Charges */}
        <div className="col-lg-4 ps-lg-4 mt-5 mt-lg-0">
          <h1 className="display-6 fw-bold">
            List of Charges
          </h1>

          <p className="text-muted mt-4 lh-lg">
            View a transparent breakdown of brokerage, taxes, and
            other applicable charges before you trade.
          </p>

          <a href="#" className="text-decoration-none">
            View detailed charges →
          </a>
        </div>

      </div>
    </div>
  );
}

export default Brokerage;