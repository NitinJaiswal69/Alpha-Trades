const express = require("express");
const authMiddleware = require("../auth/authMiddleware");
const {
  MarketDataError,
  getQuote,
  normalizeSymbol,
} = require("../services/marketData");

const router = express.Router();

router.get("/quote/:symbol", authMiddleware, async (req, res) => {
  try {
    return res.status(200).json(await getQuote(req.params.symbol));
  } catch (error) {
    console.error("Unable to fetch market quote:", error.message);
    return res
      .status(error instanceof MarketDataError ? error.status : 502)
      .json({ message: error.message || "Unable to fetch market data." });
  }
});

router.get("/quotes", authMiddleware, async (req, res) => {
  const symbols = [
    ...new Set(
      String(req.query.symbols || "")
        .split(",")
        .map(normalizeSymbol)
        .filter(Boolean),
    ),
  ];
  if (!symbols.length || symbols.length > 20)
    return res
      .status(400)
      .json({ message: "Provide between one and twenty market symbols." });
  const results = await Promise.allSettled(symbols.map(getQuote));
  const quotes = {};
  const errors = {};
  results.forEach((result, index) => {
    if (result.status === "fulfilled") quotes[symbols[index]] = result.value;
    else
      errors[symbols[index]] =
        result.reason.message || "Unable to fetch market data.";
  });
  return res.status(200).json({ quotes, errors });
});

module.exports = router;
