const express = require("express");
const authMiddleware = require("../auth/authMiddleware");

const router = express.Router();
const quotes = new Map();
const CACHE_TTL_MS = 60 * 1000;

router.get("/quote/:symbol", authMiddleware, async (req, res) => {
  const symbol = req.params.symbol.trim().toUpperCase();

  if (!/^[A-Z0-9.-]{1,32}$/.test(symbol)) {
    return res.status(400).json({ message: "Enter a valid market symbol." });
  }

  if (!process.env.ALPHA_VANTAGE_API_KEY) {
    return res.status(503).json({ message: "Market data is not configured." });
  }

  const cachedQuote = quotes.get(symbol);
  if (cachedQuote && Date.now() - cachedQuote.createdAt < CACHE_TTL_MS) {
    return res.status(200).json(cachedQuote.data);
  }

  try {
    const query = new URLSearchParams({
      function: "GLOBAL_QUOTE",
      symbol,
      apikey: process.env.ALPHA_VANTAGE_API_KEY,
    });
    const response = await fetch(`https://www.alphavantage.co/query?${query}`);

    if (!response.ok) {
      throw new Error(`Alpha Vantage responded with ${response.status}`);
    }

    const payload = await response.json();
    const quote = payload["Global Quote"];

    if (!quote || Object.keys(quote).length === 0) {
      const message =
        payload.Note || payload.Information || payload["Error Message"];
      return res.status(502).json({
        message: message || "No market quote was found for this symbol.",
      });
    }

    const data = {
      symbol: quote["01. symbol"],
      open: Number(quote["02. open"]),
      high: Number(quote["03. high"]),
      low: Number(quote["04. low"]),
      price: Number(quote["05. price"]),
      volume: Number(quote["06. volume"]),
      latestTradingDay: quote["07. latest trading day"],
      previousClose: Number(quote["08. previous close"]),
      change: Number(quote["09. change"]),
      changePercent: quote["10. change percent"],
    };

    quotes.set(symbol, { data, createdAt: Date.now() });
    return res.status(200).json(data);
  } catch (error) {
    console.error("Unable to fetch market quote:", error.message);
    return res.status(502).json({ message: "Unable to fetch market data." });
  }
});

module.exports = router;
