import { Search } from "lucide-react";
import { useContext, useMemo, useState } from "react";
import { watchlist } from "../../data/data";
import GeneralContext from "./GeneralContext";
import { DoughnutChart } from "./Doughnut";
const WatchList = () => {
    const [query, setQuery] = useState("");
    const stocks = useMemo(
        () =>
            watchlist.filter((stock) =>
                stock.name.toLowerCase().includes(query.toLowerCase()),
            ),
        [query],
    );
    const data = {
        labels: stocks.map((stock) => stock.name),
        datasets: [
            {
                label: "Price",
                data: stocks.map((stock) => Number(stock.price || 0)),
                backgroundColor: [
                    "rgba(40, 86, 215, 0.7)",
                    "rgba(22, 131, 90, 0.7)",
                    "rgba(215, 71, 90, 0.7)",
                    "rgba(17, 24, 39, 0.7)",
                    "rgba(100, 116, 139, 0.7)",
                    "rgba(229, 234, 242, 0.9)",
                ],
                borderColor: [
                    "#2856d7",
                    "#16835a",
                    "#d7475a",
                    "#111827",
                    "#64748b",
                    "#e5eaf2",
                ],
                borderWidth: 1,
            },

        ],
    };

    return (
        <section className="watchlist-card">
            <div className="position-relative">
                <Search
                    size={16}
                    className="position-absolute top-50 translate-middle-y ms-3 text-secondary"
                />
                <input
                    className="form-control watchlist-search ps-5"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search instruments"
                    aria-label="Search watchlist"
                />
            </div>
            <div className="px-3 py-2 d-flex justify-content-between align-items-center">
                <span className="small fw-bold">Watchlist</span>
                <span className="small text-secondary">
                    {stocks.length} instruments
                </span>
            </div>
            <ul className="list-group list-group-flush">
                {stocks.map((stock) => (
                    <WatchListItem key={stock.name} stock={stock} />
                ))}
            </ul>
            <DoughnutChart data={data} />
        </section>
    );
};
const WatchListItem = ({ stock }) => {
    const { openBuyWindow, openSellWindow } = useContext(GeneralContext);
    const movement = stock.isDown ? "negative" : "positive";
    return (
        <li className="list-group-item watch-item">
            <div className="d-flex align-items-center justify-content-between gap-2">
                <div>
                    <div className="watch-symbol">{stock.name}</div>
                    <small className={movement}>{stock.percent}</small>
                </div>
                <div className="text-end">
                    <div className="watch-price">₹{Number(stock.price).toFixed(2)}</div>
                    <div className="trade-actions mt-1">
                        <button
                            className="btn btn-sm btn-outline-success py-0 px-2 me-1"
                            onClick={() => openBuyWindow(stock)}
                        >
                            Buy
                        </button>
                        <button
                            className="btn btn-sm btn-outline-danger py-0 px-2"
                            onClick={() => openSellWindow(stock)}
                        >
                            Sell
                        </button>
                    </div>
                </div>
            </div>
        </li>
    );
};
export default WatchList;
