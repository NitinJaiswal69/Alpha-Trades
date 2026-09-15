import { useContext, useEffect, useState } from "react";
import api from "../../api/api";
import { Empty, PageHeader } from "./Holdings";
import GeneralContext from "../components/GeneralContext";
const Positions = () => {
  const { portfolioVersion } = useContext(GeneralContext);
  const [positions, setPositions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  useEffect(() => {
    setLoading(true);
    api
      .get("/positions/allPositions")
      .then((response) =>
        setPositions(Array.isArray(response.data) ? response.data : []),
      )
      .catch((requestError) =>
        setError(
          requestError.response?.data?.message || "Unable to load positions.",
        ),
      )
      .finally(() => setLoading(false));
  }, [portfolioVersion]);
  return (
    <div>
      <PageHeader
        label="Trading"
        title={`Positions · ${positions.length}`}
        copy="Your active market positions."
      />
      {loading ? (
        <div className="skeleton" style={{ height: 300 }} />
      ) : error ? (
        <div className="alert alert-danger auth-alert">{error}</div>
      ) : (
        <section className="dashboard-panel table-wrap">
          {positions.length === 0 ? (
            <Empty
              title="No open positions"
              copy="Open positions will appear here as you trade."
            />
          ) : (
            <table className="table data-table">
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Instrument</th>
                  <th>Quantity</th>
                  <th>Average</th>
                  <th>Last price</th>
                  <th>P&amp;L</th>
                  <th>Change</th>
                </tr>
              </thead>
              <tbody>
                {positions.map((position) => {
                  const hasPrice =
                    Number.isFinite(Number(position.price)) &&
                    Number(position.price) > 0;
                  const pnl = hasPrice
                    ? (Number(position.price) - Number(position.avg || 0)) *
                      Number(position.qty || 0)
                    : null;
                  return (
                    <tr key={position._id}>
                      <td>
                        <span className="badge-soft-neutral">
                          {position.product}
                        </span>
                      </td>
                      <td className="fw-bold">{position.name}</td>
                      <td>{position.qty}</td>
                      <td>₹{Number(position.avg || 0).toFixed(2)}</td>
                      <td title={position.marketError || ""}>
                        {hasPrice
                          ? `₹${Number(position.price).toFixed(2)}`
                          : "Live quote unavailable"}
                      </td>
                      <td
                        className={
                          pnl === null ? "" : pnl >= 0 ? "positive" : "negative"
                        }
                      >
                        {pnl === null
                          ? "—"
                          : `${pnl >= 0 ? "+" : ""}₹${pnl.toFixed(2)}`}
                      </td>
                      <td className={position.isLoss ? "negative" : "positive"}>
                        {position.day || "0%"}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </section>
      )}
    </div>
  );
};
export default Positions;
