import { Landmark, LoaderCircle, WalletCards } from "lucide-react";
import { useEffect, useState } from "react";
import api from "../../api/api";
import { PageHeader, Stat } from "./Holdings";
const money = (value) =>
  `₹${Number(value || 0).toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
const Funds = () => {
  const [funds, setFunds] = useState(null);
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [error, setError] = useState("");
  useEffect(() => {
    api
      .get("/funds/allFunds")
      .then((response) => setFunds(response.data))
      .catch((requestError) =>
        setError(
          requestError.response?.data?.message || "Unable to load funds.",
        ),
      )
      .finally(() => setLoading(false));
  }, []);
  const createFunds = async () => {
    setCreating(true);
    setError("");
    try {
      const response = await api.post("/funds/addFunds");
      setFunds(response.data);
    } catch (requestError) {
      setError(
        requestError.response?.data?.message ||
          "Unable to create funds account.",
      );
    } finally {
      setCreating(false);
    }
  };
  if (loading) return <div className="skeleton" style={{ height: 300 }} />;
  if (!funds)
    return (
      <div>
        <PageHeader
          label="Funds"
          title="Set up your funds"
          copy="Create your funds account before placing an order."
        />
        <section className="dashboard-panel empty-state">
          <span className="empty-icon">
            <WalletCards size={23} />
          </span>
          <h2 className="h5 fw-bold">No funds account yet</h2>
          <p className="small mb-3">
            Your account has no funds record at the moment.
          </p>
          {error && (
            <div className="alert alert-danger auth-alert text-start">
              {error}
            </div>
          )}
          <button
            className="btn btn-primary"
            onClick={createFunds}
            disabled={creating}
          >
            {creating && <LoaderCircle size={16} className="spin me-2" />}Create
            funds account
          </button>
        </section>
      </div>
    );
  return (
    <div>
      <PageHeader
        label="Funds"
        title="Your available funds"
        copy="Balances supplied by your trading account."
      />
      <div className="row g-3 mb-4">
        <Stat
          label="Available funds"
          value={money(funds.availableCash)}
          className="positive"
        />
        <Stat label="Opening balance" value={money(funds.openingBalance)} />
        <Stat
          label="Previous close"
          value={money(funds.previousClosingBalance)}
        />
      </div>
      <section className="dashboard-panel p-4">
        <div className="d-flex align-items-center gap-2 mb-4">
          <span className="empty-icon m-0">
            <Landmark size={20} />
          </span>
          <div>
            <h2 className="h5 fw-bold mb-0">Equity account</h2>
            <p className="small text-secondary mb-0">
              Margin and collateral details
            </p>
          </div>
        </div>
        <div className="row g-0">
          {[
            ["Funds added", funds.payin],
            ["SPAN", funds.span],
            ["Delivery margin", funds.deliveryMargin],
            ["Exposure", funds.exposure],
            ["Options premium", funds.optionsPremium],
            ["Liquid collateral", funds.collateralLiquid],
            ["Equity collateral", funds.collateralEquity],
          ].map(([label, value]) => (
            <div
              className="col-md-6 py-3 border-top d-flex justify-content-between"
              key={label}
            >
              <span className="text-secondary">{label}</span>
              <strong>{money(value)}</strong>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
export default Funds;
