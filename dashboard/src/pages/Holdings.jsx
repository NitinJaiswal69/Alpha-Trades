import { ChartNoAxesCombined } from "lucide-react";
import { useContext, useEffect, useMemo, useState } from "react";
import api from "../../api/api";
import { DashboardLoading } from "./Summary";
import { VerticalGraph } from "../components/VerticalGraph";
import GeneralContext from "../components/GeneralContext";

const currency = (value) =>
    `₹${Number(value || 0).toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

const Holdings = () => {
    const { portfolioVersion } = useContext(GeneralContext);
    const [holdings, setHoldings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const labels = holdings.map((holding) => holding.name);

    const data = {
        labels,
        datasets: [
            {
                label: "Invested value",
                data: holdings.map((holding) => Number(holding.avg || 0) * Number(holding.qty || 0)),
                backgroundColor: "rgba(40, 86, 215, 0.7)",
            },
            {
                label: "Current value",
                data: holdings.map((holding) => Number(holding.price || 0) * Number(holding.qty || 0)),
                backgroundColor: "rgba(22, 131, 90, 0.7)",
            },
        ],
    };



    useEffect(() => {
        api
            .get("/holdings/allHoldings")
            .then((response) =>
                setHoldings(Array.isArray(response.data) ? response.data : []),
            )
            .catch((requestError) =>
                setError(
                    requestError.response?.data?.message || "Unable to load holdings.",
                ),
            )
            .finally(() => setLoading(false));
    }, [portfolioVersion]);

    const totals = useMemo(() => {
        const investment = holdings.reduce(
            (sum, item) => sum + Number(item.avg || 0) * Number(item.qty || 0),
            0,
        );
        const hasUnavailablePrice = holdings.some((item) => !Number.isFinite(Number(item.price)) || Number(item.price) <= 0);
        const value = hasUnavailablePrice ? null : holdings.reduce(
            (sum, item) => sum + Number(item.price) * Number(item.qty || 0),
            0,
        );
        return { investment, value, pnl: value === null ? null : value - investment };
    }, [holdings]);
    if (loading) return <DashboardLoading />;
    if (error)
        return <div className="alert alert-danger auth-alert">{error}</div>;
    return (
        <div>
            <PageHeader
                label="Portfolio"
                title={`Holdings · ${holdings.length}`}
                copy="Your long-term investments, in one place."
            />
            <div className="row g-3 mb-4">
                <Stat label="Invested value" value={currency(totals.investment)} />
                <Stat label="Current value" value={totals.value === null ? "Live quote unavailable" : currency(totals.value)} />
                <Stat
                    label="Overall P&amp;L"
                    value={totals.pnl === null ? "—" : `${totals.pnl >= 0 ? "+" : ""}${currency(totals.pnl)}`}
                    className={totals.pnl === null ? "" : totals.pnl >= 0 ? "positive" : "negative"}
                />
            </div>
            <section className="dashboard-panel table-wrap">
                {holdings.length === 0 ? (
                    <Empty />
                ) : (
                    <table className="table data-table">
                        <thead>
                            <tr>
                                <th>Instrument</th>
                                <th>Qty.</th>
                                <th>Average</th>
                                <th>Last price</th>
                                <th>Current value</th>
                                <th>P&amp;L</th>
                                <th>Day change</th>
                            </tr>
                        </thead>
                        <tbody>
                            {holdings.map((stock) => {
                                const qty = Number(stock.qty || 0);
                                const hasPrice = Number.isFinite(Number(stock.price)) && Number(stock.price) > 0;
                                const current = hasPrice ? qty * Number(stock.price) : null;
                                const pnl = current === null ? null : current - qty * Number(stock.avg || 0);
                                return (
                                    <tr key={stock._id}>
                                        <td className="fw-bold">{stock.name}</td>
                                        <td>{qty}</td>
                                        <td>{currency(stock.avg)}</td>
                                        <td title={stock.marketError || ""}>{hasPrice ? currency(stock.price) : "Live quote unavailable"}</td>
                                        <td>{current === null ? "—" : currency(current)}</td>
                                        <td className={pnl === null ? "" : pnl >= 0 ? "positive" : "negative"}>
                                            {pnl === null ? "—" : <>{pnl >= 0 ? "+" : ""}{currency(pnl)}</>}
                                        </td>
                                        <td className={stock.isLoss ? "negative" : "positive"}>
                                            {stock.day || "0%"}
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                )}
            </section>
            <VerticalGraph data={data} />
        </div>
    );
};
export const PageHeader = ({ label, title, copy }) => (
    <header className="mb-4">
        <p className="page-eyebrow mb-2">{label}</p>
        <h1 className="page-title h2 mb-1">{title}</h1>
        <p className="text-secondary mb-0">{copy}</p>
    </header>
);
export const Stat = ({ label, value, className = "" }) => (
    <div className="col-md-4">
        <div className="dashboard-panel metric-card">
            <p className="metric-label mb-2">{label}</p>
            <div className={`metric-value ${className}`}>{value}</div>
        </div>
    </div>
);
export const Empty = ({
    title = "No holdings yet",
    copy = "Your holdings will appear here after you place your first order.",
}) => (
    <div className="empty-state">
        <span className="empty-icon">
            <ChartNoAxesCombined size={23} />
        </span>
        <h2 className="h5 fw-bold">{title}</h2>
        <p className="small mb-0">{copy}</p>
    </div>
);
export default Holdings;
