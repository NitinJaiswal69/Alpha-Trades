import { useEffect, useState } from "react";
import axios from "axios";

const Summary = () => {
  const [funds, setFunds] = useState(null);
  const [allHoldings, setAllHoldings] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:3002/funds/allFunds")
      .then((response) => {
        setFunds(response.data);
      })
      .catch((error) => {
        console.error("Error fetching funds:", error);
      });

    axios
      .get("http://localhost:3002/holdings/allHoldings")
      .then((response) => {
        setAllHoldings(response.data);
      })
      .catch((error) => {
        console.error("Error fetching holdings:", error);
      });
  }, []);

  if (!funds) {
    return (
      <div className="container-fluid px-4 py-4">
        Loading...
      </div>
    );
  }

  // Total Investment
  const totalInvestment = allHoldings.reduce(
    (total, stock) => total + stock.avg * stock.qty,
    0
  );

  // Current Value
  const currentValue = allHoldings.reduce(
    (total, stock) => total + stock.price * stock.qty,
    0
  );

  // Total P&L
  const totalPnL = currentValue - totalInvestment;

  // P&L Percentage
  const pnlPercentage =
    totalInvestment > 0
      ? (totalPnL / totalInvestment) * 100
      : 0;

  const pnlClass =
    totalPnL >= 0
      ? "text-success"
      : "text-danger";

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
              ₹{funds.availableCash.toFixed(2)}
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

              <span>
                ₹0.00
              </span>
            </div>

            <div className="d-flex justify-content-between">
              <span className="text-secondary">
                Opening balance
              </span>

              <span>
                ₹{funds.openingBalance.toFixed(2)}
              </span>
            </div>

          </div>

        </div>

        <hr className="mt-4 text-secondary opacity-25" />

      </div>

      {/* Holdings */}
      <div className="mb-4">

        <p className="text-secondary mb-3">
          Holdings ({allHoldings.length})
        </p>

        <div className="row align-items-center">

          {/* P&L */}
          <div className="col-md-4">

            <h3 className={`fw-normal ${pnlClass} mb-1`}>
              ₹{totalPnL.toFixed(2)}

              <small className="fs-6 ms-2">
                {totalPnL >= 0 ? "+" : ""}
                {pnlPercentage.toFixed(2)}%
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

              <span>
                ₹{currentValue.toFixed(2)}
              </span>
            </div>

            <div className="d-flex justify-content-between">
              <span className="text-secondary">
                Investment
              </span>

              <span>
                ₹{totalInvestment.toFixed(2)}
              </span>
            </div>

          </div>

        </div>

        <hr className="mt-4 text-secondary opacity-25" />

      </div>

    </div>
  );
};

export default Summary;