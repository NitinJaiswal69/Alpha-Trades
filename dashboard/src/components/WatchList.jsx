import { Search } from "lucide-react";
import { useContext, useEffect, useMemo, useState } from "react";
import { watchlistSymbols } from "../../data/data";
import api from "../../api/api";
import GeneralContext from "./GeneralContext";
import { DoughnutChart } from "./Doughnut";

const WatchList = () => {
  const [query, setQuery] = useState("");
  const [quotes, setQuotes] = useState({});
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("/market/quotes", {
        params: { symbols: watchlistSymbols.join(",") },
      })
      .then((response) => {
        setQuotes(response.data.quotes || {});
        setErrors(response.data.errors || {});
      })
      .catch((error) =>
        setErrors({
          market:
            error.response?.data?.message || "Unable to load live market data.",
        }),
      )
      .finally(() => setLoading(false));
  }, []);

  const stocks = useMemo(
    () =>
      watchlistSymbols
        .filter((symbol) => symbol.toLowerCase().includes(query.toLowerCase()))
        .map((symbol) => ({
          name: symbol,
          ...quotes[symbol],
          error: errors[symbol],
        })),
    [query, quotes, errors],
  );
  const chartData = useMemo(
    () => ({
      labels: stocks
        .filter((stock) => Number.isFinite(stock.price))
        .map((stock) => stock.name),
      datasets: [
        {
          label: "Live price",
          data: stocks
            .filter((stock) => Number.isFinite(stock.price))
            .map((stock) => stock.price),
          backgroundColor: [
            "rgba(40, 86, 215, 0.7)",
            "rgba(22, 131, 90, 0.7)",
            "rgba(215, 71, 90, 0.7)",
            "rgba(17, 24, 39, 0.7)",
            "rgba(100, 116, 139, 0.7)",
          ],
          borderColor: "#2856d7",
          borderWidth: 1,
        },
      ],
    }),
    [stocks],
  );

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
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search instruments"
          aria-label="Search watchlist"
        />
      </div>
      <div className="px-3 py-2 d-flex justify-content-between align-items-center">
        <span className="small fw-bold">Watchlist</span>
        <span className="small text-secondary">
          {loading ? "Loading live data…" : `${stocks.length} instruments`}
        </span>
      </div>
      {errors.market && (
        <p className="px-3 text-danger small mb-2">{errors.market}</p>
      )}
      <ul className="list-group list-group-flush watchlist-items">
        {stocks.map((stock) => (
          <WatchListItem key={stock.name} stock={stock} />
        ))}
      </ul>
      <div className="watchlist-chart">
        <div className="d-flex align-items-center justify-content-between mb-2">
          <span className="small fw-bold">Price distribution</span>
          <span className="small text-secondary">Live data</span>
        </div>
        {chartData.labels.length > 0 ? (
          <DoughnutChart data={chartData} />
        ) : (
          <p className="small text-secondary mb-0">
            Live prices are unavailable while the quote limit is reached.
          </p>
        )}
      </div>
    </section>
  );
};

const WatchListItem = ({ stock }) => {
  const { openBuyWindow, openSellWindow } = useContext(GeneralContext);
  const isDown = Number(stock.change) < 0;
  return (
    <li className="list-group-item watch-item">
      <div className="watch-item-row d-flex align-items-center justify-content-between gap-2">
        <div className="watch-item-details">
          <div className="watch-symbol">{stock.name}</div>
          {stock.error ? (
            <small className="watch-status negative" title={stock.error}>
              Quote limit reached
            </small>
          ) : stock.changePercent ? (
            <small
              className={
                isDown ? "watch-status negative" : "watch-status positive"
              }
            >
              {stock.changePercent}
            </small>
          ) : (
            <small className="watch-status text-secondary">
              Price unavailable
            </small>
          )}
        </div>
        <div className="text-end flex-shrink-0">
          {Number.isFinite(stock.price) && (
            <div className="watch-price">₹{stock.price.toFixed(2)}</div>
          )}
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
