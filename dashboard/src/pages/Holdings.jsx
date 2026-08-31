
import { holdings } from "../../data/data";

const Holdings = () => {
  // Total Investment
  const totalInvestment = holdings.reduce(
    (total, stock) => total + stock.avg * stock.qty,
    0
  );

  // Current Value
  const currentValue = holdings.reduce(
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
    totalPnL >= 0 ? "text-success" : "text-danger";

  return (
    <div className="container-fluid">

      {/* Header */}
      <div className="mb-4">
        <h3 className="fw-normal mb-1">
          Holdings ({holdings.length})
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
            {holdings.map((stock, index) => {
              const investment =
                stock.avg * stock.qty;

              const currValue =
                stock.price * stock.qty;

              const pnl =
                currValue - investment;

              const profitClass =
                pnl >= 0
                  ? "text-success"
                  : "text-danger";

              const dayClass =
                stock.isLoss
                  ? "text-danger"
                  : "text-success";

              return (
                <tr key={index}>

                  <td className="fw-medium">
                    {stock.name}
                  </td>

                  <td>
                    {stock.qty}
                  </td>

                  <td>
                    ₹{stock.avg.toFixed(2)}
                  </td>

                  <td>
                    ₹{stock.price.toFixed(2)}
                  </td>

                  <td>
                    ₹{currValue.toFixed(2)}
                  </td>

                  <td className={profitClass}>
                    ₹{pnl.toFixed(2)}
                  </td>

                  <td className={profitClass}>
                    {stock.net}
                  </td>

                  <td className={dayClass}>
                    {stock.day}
                  </td>

                </tr>
              );
            })}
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

