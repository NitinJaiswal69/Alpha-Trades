import { useContext, useState } from "react";
import axios from "axios";

import GeneralContext from "./GeneralContext";

const SellActionWindow = ({ uid }) => {
  const { closeSellWindow } = useContext(GeneralContext);

  const [stockQuantity, setStockQuantity] = useState(1);
  const [stockPrice, setStockPrice] = useState(0);
  const [error, setError] = useState("");

  const handleSellClick = async () => {
    setError("");

    try {
      await axios.post("http://localhost:3002/orders/newOrder", {
        name: uid,
        qty: Number(stockQuantity),
        price: Number(stockPrice),
        mode: "SELL",
      });

      closeSellWindow();
    } catch (error) {
      console.error("Sell order error:", error);

      if (error.response) {
        setError(
          error.response.data.message || "Unable to sell stock"
        );
      } else {
        setError("Something went wrong. Please try again.");
      }
    }
  };

  const totalValue =
    Number(stockQuantity) * Number(stockPrice);

  return (
    <div
      className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center"
      style={{
        backgroundColor: "rgba(0, 0, 0, 0.45)",
        zIndex: 9999,
      }}
    >
      <div
        className="bg-white rounded-3 shadow p-4"
        style={{
          width: "400px",
          maxWidth: "90%",
        }}
      >
        {/* Header */}
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h5 className="mb-0">
            Sell {uid}
          </h5>

          <button
            type="button"
            className="btn-close"
            onClick={closeSellWindow}
          />
        </div>

        {/* Inputs */}
        <div className="row g-3">
          <div className="col-6">
            <label className="form-label">
              Qty.
            </label>

            <input
              type="number"
              min="1"
              className="form-control"
              value={stockQuantity}
              onChange={(e) => {
                setStockQuantity(e.target.value);
                setError("");
              }}
            />
          </div>

          <div className="col-6">
            <label className="form-label">
              Price
            </label>

            <input
              type="number"
              min="0"
              step="0.05"
              className="form-control"
              value={stockPrice}
              onChange={(e) => {
                setStockPrice(e.target.value);
                setError("");
              }}
            />
          </div>
        </div>

        {/* Total */}
        <div className="d-flex justify-content-between mt-3">
          <span className="text-secondary small">
            Total
          </span>

          <span className="fw-medium">
            ₹{totalValue.toFixed(2)}
          </span>
        </div>

        {/* Error */}
        {error && (
          <div className="alert alert-danger py-2 mt-3 mb-0">
            {error}
          </div>
        )}

        {/* Buttons */}
        <div className="d-flex justify-content-between align-items-center mt-4 pt-3 border-top">
          <span className="text-secondary small">
            You will receive ₹{totalValue.toFixed(2)}
          </span>

          <div className="d-flex gap-2">
            <button
              type="button"
              className="btn btn-danger px-4"
              onClick={handleSellClick}
            >
              Sell
            </button>

            <button
              type="button"
              className="btn btn-outline-secondary px-4"
              onClick={closeSellWindow}
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SellActionWindow;