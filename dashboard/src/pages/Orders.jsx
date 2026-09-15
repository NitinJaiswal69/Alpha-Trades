import { ClipboardList } from "lucide-react";
import { useEffect, useState } from "react";
import api from "../../api/api";
import { Empty, PageHeader } from "./Holdings";
const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  useEffect(() => {
    api
      .get("/orders/allOrders")
      .then((response) =>
        setOrders(Array.isArray(response.data) ? response.data : []),
      )
      .catch((requestError) =>
        setError(
          requestError.response?.data?.message || "Unable to load orders.",
        ),
      )
      .finally(() => setLoading(false));
  }, []);
  return (
    <div>
      <PageHeader
        label="Activity"
        title="Orders"
        copy="Your recent buy and sell activity."
      />
      {loading ? (
        <div className="skeleton" style={{ height: 300 }} />
      ) : error ? (
        <div className="alert alert-danger auth-alert">{error}</div>
      ) : (
        <section className="dashboard-panel table-wrap">
          {orders.length === 0 ? (
            <Empty
              title="No orders yet"
              copy="Orders from the watchlist will appear here."
              icon={<ClipboardList />}
            />
          ) : (
            <table className="table data-table">
              <thead>
                <tr>
                  <th>Instrument</th>
                  <th>Type</th>
                  <th>Quantity</th>
                  <th>Price</th>
                  <th>Value</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr key={order._id}>
                    <td className="fw-bold">{order.name}</td>
                    <td>
                      <span
                        className={
                          order.mode === "BUY"
                            ? "badge-soft-success"
                            : "badge-soft-danger"
                        }
                      >
                        {order.mode}
                      </span>
                    </td>
                    <td>{order.qty}</td>
                    <td>₹{Number(order.price || 0).toFixed(2)}</td>
                    <td>
                      ₹
                      {(
                        Number(order.qty || 0) * Number(order.price || 0)
                      ).toFixed(2)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </section>
      )}
    </div>
  );
};
export default Orders;
