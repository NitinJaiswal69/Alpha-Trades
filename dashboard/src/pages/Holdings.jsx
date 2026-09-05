import { useEffect, useState } from "react";
import axios from "axios";

const Holdings = () => {
  const [allHoldings, setAllHoldings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    axios
      .get("http://localhost:3002/holdings/allHoldings")
      .then((response) => {
        console.log("Holdings from backend:", response.data);
        setAllHoldings(Array.isArray(response.data) ? response.data : []);
      })
      .catch((error) => {
        console.error("Error fetching holdings:", error);
        setError("Unable to load holdings.");
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  // =========================
  // TOTAL INVESTMENT
  // =========================
  const totalInvestment = allHoldings.reduce(
    (total, stock) =>
      total +
      Number(stock.avg || 0) * Number(stock.qty || 0),
    0
  );

  // =========================
  // CURRENT VALUE
  // =========================
  const currentValue = allHoldings.reduce(
    (total, stock) =>
      total +
      Number(stock.price || 0) * Number(stock.qty || 0),
    0
  );

  // =========================
  // TOTAL P&L
  // =========================
  const totalPnL = currentValue - totalInvestment;

  // =========================
  // P&L PERCENTAGE
  // =========================
  const pnlPercentage =
    totalInvestment > 0
      ? (totalPnL / totalInvestment) * 100
      : 0;

  const pnlClass =
    totalPnL >= 0
      ? "text-success"
      : "text-danger";

  // =========================
  // LOADING
  // =========================
  if (loading) {
    return (
      <div className="container-fluid">
        <p className="text-secondary">
          Loading holdings...
        </p>
      </div>
    );
  }

  // =========================
  // ERROR
  // =========================
  if (error) {
    return (
      <div className="container-fluid">
        <div className="alert alert-danger">
          {error}
        </div>
      </div>
    );
  }

  return (
    <div className="container-fluid">

      {/* Header */}
      <div className="mb-4">
        <h3 className="fw-normal mb-1">
          Holdings ({allHoldings.length})
        </h3>

        <p className="text-secondary mb-0">
          Your current investments
        </p>
      </div>

      {/* Holdings Table */}
      <div
        className="border rounded bg-white"
        style={{
          maxHeight: "400px",
          overflowY: "auto",
          overflowX: "auto",
        }}
      >
        <table className="table table-hover align-middle mb-0">

          {/* Table Header */}
          <thead
            className="table-light"
            style={{
              position: "sticky",
              top: 0,
              zIndex: 2,
            }}
          >
            <tr>
              <th>Instrument</th>
              <th>Qty.</th>
              <th>Avg. cost</th>
              <th>LTP</th>
              <th>Cur. val</th>
              <th>P&L</th>
              <th>Net chg.</th>
              <th>Day chg.</th>
            </tr>
          </thead>

          {/* Table Body */}
          <tbody>
            {allHoldings.length === 0 ? (
              <tr>
                <td
                  colSpan="8"
                  className="text-center text-secondary py-5"
                >
                  No holdings available
                </td>
              </tr>
            ) : (
              allHoldings.map((stock) => {
                const qty = Number(stock.qty || 0);
                const avg = Number(stock.avg || 0);
                const price = Number(stock.price || 0);

                const investment = avg * qty;
                const currValue = price * qty;
                const pnl = currValue - investment;

                const profitClass =
                  pnl >= 0
                    ? "text-success"
                    : "text-danger";

                const dayClass =
                  stock.isLoss
                    ? "text-danger"
                    : "text-success";

                return (
                  <tr key={stock._id}>

                    <td className="fw-medium">
                      {stock.name}
                    </td>

                    <td>
                      {qty}
                    </td>

                    <td>
                      ₹{avg.toFixed(2)}
                    </td>

                    <td>
                      ₹{price.toFixed(2)}
                    </td>

                    <td>
                      ₹{currValue.toFixed(2)}
                    </td>

                    <td className={profitClass}>
                      ₹{pnl.toFixed(2)}
                    </td>

                    <td className={profitClass}>
                      {stock.net || "0%"}
                    </td>

                    <td className={dayClass}>
                      {stock.day || "0%"}
                    </td>

                  </tr>
                );
              })
            )}
          </tbody>

        </table>
      </div>

      {/* Summary */}
      <div className="row g-4 mt-4">

        {/* Total Investment */}
        <div className="col-md-4">
          <div
            className="border rounded p-4 bg-white h-100"
            style={{ minHeight: "130px" }}
          >
            <p className="text-secondary mb-2">
              Total investment
            </p>

            <h4 className="mb-0 fs-5">
              ₹{totalInvestment.toFixed(2)}
            </h4>
          </div>
        </div>

        {/* Current Value */}
        <div className="col-md-4">
          <div
            className="border rounded p-4 bg-white h-100"
            style={{ minHeight: "130px" }}
          >
            <p className="text-secondary mb-2">
              Current value
            </p>

            <h4 className="mb-0 fs-5">
              ₹{currentValue.toFixed(2)}
            </h4>
          </div>
        </div>

        {/* P&L */}
        <div className="col-md-4">
          <div
            className="border rounded p-4 bg-white h-100"
            style={{ minHeight: "130px" }}
          >
            <p className="text-secondary mb-2">
              P&L
            </p>

            <h4 className={`${pnlClass} mb-0 fs-5`}>
              ₹{totalPnL.toFixed(2)}

              <span className="ms-2 fs-6">
                {totalPnL >= 0 ? "+" : ""}
                {pnlPercentage.toFixed(2)}%
              </span>
            </h4>
          </div>
        </div>

      </div>

    </div>
  );
};

export default Holdings;