const quotes = new Map();
// Alpha Vantage's standard plan has a small daily request quota. Reuse a verified
// quote throughout the trading day instead of spending quota on every page visit.
const CACHE_TTL_MS = 24 * 60 * 60 * 1000;

class MarketDataError extends Error {
  constructor(message, status = 502) {
    super(message);
    this.status = status;
  }
}

const normalizeSymbol = (value) =>
  String(value || "")
    .trim()
    .toUpperCase();

const getQuote = async (rawSymbol) => {
  const symbol = normalizeSymbol(rawSymbol);
  if (!/^[A-Z0-9.-]{1,32}$/.test(symbol))
    throw new MarketDataError("Enter a valid market symbol.", 400);
  if (!process.env.ALPHA_VANTAGE_API_KEY)
    throw new MarketDataError("Market data is not configured.", 503);
  const cachedQuote = quotes.get(symbol);
  if (cachedQuote && Date.now() - cachedQuote.createdAt < CACHE_TTL_MS)
    return cachedQuote.data;
  let response;
  try {
    const query = new URLSearchParams({
      function: "GLOBAL_QUOTE",
      symbol,
      apikey: process.env.ALPHA_VANTAGE_API_KEY,
    });
    response = await fetch(`https://www.alphavantage.co/query?${query}`);
  } catch {
    throw new MarketDataError("Unable to reach the market-data provider.");
  }
  if (!response.ok)
    throw new MarketDataError(
      `Market-data provider responded with ${response.status}.`,
    );
  const payload = await response.json();
  const quote = payload["Global Quote"];
  if (!quote || Object.keys(quote).length === 0) {
    const providerMessage =
      payload.Note || payload.Information || payload["Error Message"];
    if (providerMessage)
      console.error("Alpha Vantage quote rejected for a requested symbol.");
    if (
      /limit|frequency|call volume|requests per day/i.test(
        providerMessage || "",
      )
    ) {
      throw new MarketDataError(
        "Market-data request limit reached. Please try again after the provider quota resets.",
        429,
      );
    }
    throw new MarketDataError("No market quote was found for this symbol.");
  }
  const price = Number(quote["05. price"]);
  if (!Number.isFinite(price) || price <= 0)
    throw new MarketDataError(
      "The market-data provider returned an invalid quote.",
    );
  const data = {
    symbol: quote["01. symbol"] || symbol,
    open: Number(quote["02. open"]),
    high: Number(quote["03. high"]),
    low: Number(quote["04. low"]),
    price,
    volume: Number(quote["06. volume"]),
    latestTradingDay: quote["07. latest trading day"],
    previousClose: Number(quote["08. previous close"]),
    change: Number(quote["09. change"]),
    changePercent: quote["10. change percent"],
  };
  quotes.set(symbol, { data, createdAt: Date.now() });
  return data;
};

module.exports = { MarketDataError, getQuote, normalizeSymbol };
