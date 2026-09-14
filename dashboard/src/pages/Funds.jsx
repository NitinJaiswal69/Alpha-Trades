import { useEffect, useState } from "react";
import api from "../../api/api";

const Funds = () => {
  const [funds, setFunds] = useState(null);
  const [loading, setLoading] = useState(true);
  const [addingFunds, setAddingFunds] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    api
      .get("/funds/allFunds")
      .then((response) => {
        setFunds(response.data);
      })
      .catch((error) => {
        console.error("Error fetching funds:", error);

        if (error.response?.status === 404) {
          setError("Funds account not found. Please add funds first.");
        } else {
          setError("Unable to load funds.");
        }
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const handleAddFunds = async () => {
    setAddingFunds(true);
    setError("");
    try {
      const response = await api.post("/funds/addFunds");
      setFunds(response.data);
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Unable to add funds.");
    } finally {
      setAddingFunds(false);
    }
  };

  // Loading
  if (loading) {
    return (
      <div className="container-fluid">
        <p className="text-secondary">Loading funds...</p>
      </div>
    );
  }

  // Error
  if (error) {
    return (
      <div className="container-fluid">
        <div className="alert alert-warning">
          <p className="mb-3">{error}</p>
          <button className="btn btn-success" onClick={handleAddFunds} disabled={addingFunds}>
            {addingFunds ? "Creating account…" : "Create funds account"}
          </button>
        </div>
      </div>
    );
  }

  // No data
  if (!funds) {
    return (
      <div className="container-fluid">
        <div className="alert alert-warning">
          No funds data available.
        </div>
      </div>
    );
  }

  return (
    <div className="container-fluid">

      {/* Top section */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <p className="text-secondary mb-0">
          Instant, zero-cost fund transfers with UPI
        </p>

        <div className="d-flex gap-2">
          <button className="btn btn-success" disabled>
            Funds account active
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

            <h5 className="mb-4 fw-normal">
              Equity
            </h5>

            {/* Main balances */}
            <div className="row mb-3">

              <div className="col-md-4">
                <p className="text-secondary small mb-1">
                  Available margin
                </p>

                <h5 className="text-success mb-0">
                  ₹{Number(funds.availableCash).toFixed(2)}
                </h5>
              </div>

              <div className="col-md-4">
                <p className="text-secondary small mb-1">
                  Used margin
                </p>

                <h5 className="mb-0">
                  ₹0.00
                </h5>
              </div>

              <div className="col-md-4">
                <p className="text-secondary small mb-1">
                  Available cash
                </p>

                <h5 className="mb-0">
                  ₹{Number(funds.availableCash).toFixed(2)}
                </h5>
              </div>

            </div>

            <hr />

            {/* Opening Balance */}
            <div className="d-flex justify-content-between py-2">
              <span className="text-secondary">
                Opening Balance
              </span>

              <span>
                ₹{Number(funds.openingBalance).toFixed(2)}
              </span>
            </div>

            {/* Previous Closing Balance */}
            <div className="d-flex justify-content-between py-2">
              <span className="text-secondary">
                Previous Closing Balance
              </span>

              <span>
                ₹{Number(funds.previousClosingBalance).toFixed(2)}
              </span>
            </div>

            {/* Payin */}
            <div className="d-flex justify-content-between py-2">
              <span className="text-secondary">
                Payin
              </span>

              <span>
                ₹{Number(funds.payin).toFixed(2)}
              </span>
            </div>

            {/* SPAN */}
            <div className="d-flex justify-content-between py-2">
              <span className="text-secondary">
                SPAN
              </span>

              <span>
                ₹{Number(funds.span).toFixed(2)}
              </span>
            </div>

            {/* Delivery Margin */}
            <div className="d-flex justify-content-between py-2">
              <span className="text-secondary">
                Delivery margin
              </span>

              <span>
                ₹{Number(funds.deliveryMargin).toFixed(2)}
              </span>
            </div>

            {/* Exposure */}
            <div className="d-flex justify-content-between py-2">
              <span className="text-secondary">
                Exposure
              </span>

              <span>
                ₹{Number(funds.exposure).toFixed(2)}
              </span>
            </div>

            {/* Options Premium */}
            <div className="d-flex justify-content-between py-2">
              <span className="text-secondary">
                Options premium
              </span>

              <span>
                ₹{Number(funds.optionsPremium).toFixed(2)}
              </span>
            </div>

            <hr />

            {/* Collateral Liquid */}
            <div className="d-flex justify-content-between py-2">
              <span className="text-secondary">
                Collateral (Liquid funds)
              </span>

              <span>
                ₹{Number(funds.collateralLiquid).toFixed(2)}
              </span>
            </div>

            {/* Collateral Equity */}
            <div className="d-flex justify-content-between py-2">
              <span className="text-secondary">
                Collateral (Equity)
              </span>

              <span>
                ₹{Number(funds.collateralEquity).toFixed(2)}
              </span>
            </div>

            {/* Total Collateral */}
            <div className="d-flex justify-content-between py-2 fw-medium">
              <span>
                Total Collateral
              </span>

              <span>
                ₹{(
                  Number(funds.collateralLiquid) +
                  Number(funds.collateralEquity)
                ).toFixed(2)}
              </span>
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
