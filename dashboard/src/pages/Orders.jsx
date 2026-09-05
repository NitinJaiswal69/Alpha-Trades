import { useEffect, useState } from "react";
import axios from "axios";

const Orders = () => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:3002/orders/allOrders")
      .then((response) => {
        setOrders(response.data);
      })
      .catch((error) => {
        console.error("Error fetching orders:", error);
      });
  }, []);

  return (
    <div className="container-fluid">

      {/* Header */}
      <div className="mb-4">
        <h3 className="fw-normal mb-1">Orders</h3>

        <p className="text-secondary mb-0">
          Your orders for today
        </p>
      </div>

      {orders.length === 0 ? (

        <div className="border rounded bg-white d-flex flex-column align-items-center justify-content-center text-center py-5">
          <p className="text-secondary mb-3">
            You haven't placed any orders today
          </p>
        </div>

      ) : (

        /* Orders Table */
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
                <th>Name</th>
                <th>Qty</th>
                <th>Price</th>
                <th>Mode</th>
              </tr>
            </thead>

            {/* Table Body */}
            <tbody>
              {orders.map((order) => (
                <tr key={order._id}>
                  <td className="fw-medium">
                    {order.name}
                  </td>

                  <td>
                    {order.qty}
                  </td>

                  <td>
                    ₹{Number(order.price).toFixed(2)}
                  </td>

                  <td>
                    <span
                      className={`badge ${
                        order.mode === "BUY"
                          ? "bg-success"
                          : "bg-danger"
                      }`}
                    >
                      {order.mode}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>

          </table>
        </div>

      )}

    </div>
  );
};

export default Orders;