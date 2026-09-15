import {
  BriefcaseBusiness,
  Landmark,
  TrendingUp,
  WalletCards,
} from "lucide-react";
import { useContext, useEffect, useMemo, useState } from "react";
import api from "../../api/api";
import { useAuth } from "../components/useAuth";
import GeneralContext from "../components/GeneralContext";
const money = (value) =>
  `₹${Number(value || 0).toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
const Summary = () => {
  const { user } = useAuth();
  const { portfolioVersion } = useContext(GeneralContext);
  const [funds, setFunds] = useState(null);
  const [holdings, setHoldings] = useState([]);
  const [error, setError] = useState("");
  useEffect(() => {
    setError("");
    Promise.all([api.get("/funds/allFunds"), api.get("/holdings/allHoldings")])
      .then(([fundsResponse, holdingsResponse]) => {
        setFunds(fundsResponse.data);
        setHoldings(
          Array.isArray(holdingsResponse.data) ? holdingsResponse.data : [],
        );
      })
      .catch((requestError) =>
        setError(
          requestError.response?.data?.message ||
            "Unable to load your portfolio.",
        ),
      );
  }, [portfolioVersion]);
  const metrics = useMemo(() => {
    const investment = holdings.reduce(
      (sum, item) => sum + Number(item.avg || 0) * Number(item.qty || 0),
      0,
    );
    const unavailable = holdings.some(
      (item) => !Number.isFinite(Number(item.price)) || Number(item.price) <= 0,
    );
    const value = unavailable
      ? null
      : holdings.reduce(
          (sum, item) => sum + Number(item.price) * Number(item.qty || 0),
          0,
        );
    return {
      investment,
      value,
      pnl: value === null ? null : value - investment,
    };
  }, [holdings]);
  if (error)
    return <div className="alert alert-danger auth-alert">{error}</div>;
  if (!funds) return <DashboardLoading />;
  const pnlClass = metrics.pnl >= 0 ? "positive" : "negative";
  return (
    <div>
      <header className="mb-4">
        <p className="page-eyebrow mb-2">Portfolio overview</p>
        <h1 className="page-title h2 mb-1">
          Good morning, {user?.name?.split(" ")[0] || "Investor"}.
        </h1>
        <p className="text-secondary mb-0">
          Here is a clear view of your investing account.
        </p>
      </header>
      <section className="summary-hero mb-4">
        <div className="row align-items-center g-4">
          <div className="col-md-6">
            <p className="mb-2 text-white-50 small">Available margin</p>
            <div className="display-6 fw-bold">
              {money(funds.availableCash)}
            </div>
            <p className="mb-0 mt-2 small text-white-50">
              Ready when you find your next opportunity.
            </p>
          </div>
          <div className="col-md-6">
            <div className="row row-cols-2 g-3">
              <div>
                <small className="text-white-50 d-block">Opening balance</small>
                <strong>{money(funds.openingBalance)}</strong>
              </div>
              <div>
                <small className="text-white-50 d-block">Funds added</small>
                <strong>{money(funds.payin)}</strong>
              </div>
            </div>
          </div>
        </div>
      </section>
      <div className="row g-3">
        <Metric
          icon={<WalletCards size={19} />}
          label="Current holdings"
          value={
            metrics.value === null
              ? "Live quote unavailable"
              : money(metrics.value)
          }
        />
        <Metric
          icon={<TrendingUp size={19} />}
          label="Overall P&amp;L"
          value={
            metrics.pnl === null
              ? "—"
              : `${metrics.pnl >= 0 ? "+" : ""}${money(metrics.pnl)}`
          }
          className={metrics.pnl === null ? "" : pnlClass}
        />
        <Metric
          icon={<BriefcaseBusiness size={19} />}
          label="Invested value"
          value={money(metrics.investment)}
        />
        <Metric
          icon={<Landmark size={19} />}
          label="Holdings"
          value={holdings.length.toString()}
        />
      </div>
    </div>
  );
};
const Metric = ({ icon, label, value, className = "" }) => (
  <div className="col-sm-6 col-xl-3">
    <article className="dashboard-panel metric-card">
      <div className="d-flex justify-content-between">
        <span className="metric-label">{label}</span>
        <span className="text-secondary">{icon}</span>
      </div>
      <div className={`metric-value mt-3 ${className}`}>{value}</div>
    </article>
  </div>
);
export const DashboardLoading = () => (
  <div className="row g-3">
    <div className="col-12">
      <div className="skeleton" style={{ height: 170 }} />
    </div>
    {[1, 2, 3, 4].map((item) => (
      <div className="col-md-3" key={item}>
        <div className="skeleton" style={{ height: 115 }} />
      </div>
    ))}
  </div>
);
export default Summary;
