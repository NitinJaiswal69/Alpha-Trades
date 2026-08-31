const Funds = () => {
  return (
    <div className="container-fluid">

      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <p className="text-secondary mb-0">
          Instant, zero-cost fund transfers with UPI
        </p>

        <div className="d-flex gap-2">
          <button className="btn btn-success">
            Add funds
          </button>

          <button className="btn btn-primary">
            Withdraw
          </button>
        </div>
      </div>

      <div className="row g-4">

        {/* Equity */}
        <div className="col-md-7">
          <div className="border rounded p-4 bg-white">

            <h5 className="mb-4 fw-normal">Equity</h5>

            {/* Main balances */}
            <div className="row mb-3">

              <div className="col-md-4">
                <p className="text-secondary small mb-1">
                  Available margin
                </p>
                <h5 className="text-success mb-0">
                  4,043.10
                </h5>
              </div>

              <div className="col-md-4">
                <p className="text-secondary small mb-1">
                  Used margin
                </p>
                <h5 className="mb-0">
                  3,757.30
                </h5>
              </div>

              <div className="col-md-4">
                <p className="text-secondary small mb-1">
                  Available cash
                </p>
                <h5 className="mb-0">
                  4,043.10
                </h5>
              </div>

            </div>

            <hr />

            {/* Fund details */}
            <div className="d-flex justify-content-between py-2">
              <span className="text-secondary">
                Opening Balance
              </span>
              <span>4,043.10</span>
            </div>

            <div className="d-flex justify-content-between py-2">
              <span className="text-secondary">
                Previous Closing Balance
              </span>
              <span>3,736.40</span>
            </div>

            <div className="d-flex justify-content-between py-2">
              <span className="text-secondary">
                Payin
              </span>
              <span>4,064.00</span>
            </div>

            <div className="d-flex justify-content-between py-2">
              <span className="text-secondary">
                SPAN
              </span>
              <span>0.00</span>
            </div>

            <div className="d-flex justify-content-between py-2">
              <span className="text-secondary">
                Delivery margin
              </span>
              <span>0.00</span>
            </div>

            <div className="d-flex justify-content-between py-2">
              <span className="text-secondary">
                Exposure
              </span>
              <span>0.00</span>
            </div>

            <div className="d-flex justify-content-between py-2">
              <span className="text-secondary">
                Options premium
              </span>
              <span>0.00</span>
            </div>

            <hr />

            <div className="d-flex justify-content-between py-2">
              <span className="text-secondary">
                Collateral (Liquid funds)
              </span>
              <span>0.00</span>
            </div>

            <div className="d-flex justify-content-between py-2">
              <span className="text-secondary">
                Collateral (Equity)
              </span>
              <span>0.00</span>
            </div>

            <div className="d-flex justify-content-between py-2 fw-medium">
              <span>
                Total Collateral
              </span>
              <span>0.00</span>
            </div>

          </div>
        </div>

        {/* Commodity */}
        <div className="col-md-5">
          <div className="border rounded p-4 text-center bg-white">

            <p className="text-secondary mb-3">
              You don't have a commodity account
            </p>

            <button className="btn btn-primary">
              Open Account
            </button>

          </div>
        </div>

      </div>
    </div>
  );
};

export default Funds;