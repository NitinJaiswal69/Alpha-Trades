const Summary = () => {
  return (
    <div className="container-fluid px-4 py-4">

      {/* Greeting */}
      <div className="mb-4">
        <h6 className="mb-3 fw-normal text-dark">
          Hi, User!
        </h6>

        <hr className="text-secondary opacity-25 m-0" />
      </div>

      {/* Equity */}
      <div className="mb-4">

        <p className="text-secondary mb-3">
          Equity
        </p>

        <div className="row align-items-center">

          {/* Main Value */}
          <div className="col-md-4">
            <h3 className="fw-normal mb-1">
              3.74k
            </h3>

            <p className="text-secondary mb-0 small">
              Margin available
            </p>
          </div>

          {/* Divider */}
          <div className="col-md-1 d-none d-md-flex justify-content-center">
            <div
              className="vr opacity-25"
              style={{ height: "55px" }}
            ></div>
          </div>

          {/* Details */}
          <div className="col-md-7 mt-4 mt-md-0">

            <div className="d-flex justify-content-between mb-3">
              <span className="text-secondary">
                Margins used
              </span>

              <span>0</span>
            </div>

            <div className="d-flex justify-content-between">
              <span className="text-secondary">
                Opening balance
              </span>

              <span>3.74k</span>
            </div>

          </div>

        </div>

        <hr className="mt-4 text-secondary opacity-25" />

      </div>

      {/* Holdings */}
      <div className="mb-4">

        <p className="text-secondary mb-3">
          Holdings (13)
        </p>

        <div className="row align-items-center">

          {/* P&L */}
          <div className="col-md-4">

            <h3 className="fw-normal text-success mb-1">
              1.55k

              <small className="fs-6 ms-2">
                +5.20%
              </small>
            </h3>

            <p className="text-secondary mb-0 small">
              P&amp;L
            </p>

          </div>

          {/* Divider */}
          <div className="col-md-1 d-none d-md-flex justify-content-center">
            <div
              className="vr opacity-25"
              style={{ height: "55px" }}
            ></div>
          </div>

          {/* Details */}
          <div className="col-md-7 mt-4 mt-md-0">

            <div className="d-flex justify-content-between mb-3">
              <span className="text-secondary">
                Current Value
              </span>

              <span>31.43k</span>
            </div>

            <div className="d-flex justify-content-between">
              <span className="text-secondary">
                Investment
              </span>

              <span>29.88k</span>
            </div>

          </div>

        </div>

        <hr className="mt-4 text-secondary opacity-25" />

      </div>

    </div>
  );
};

export default Summary;   