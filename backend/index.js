require("dotenv").config();
const dns = require("dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);

const express = require("express");
const mongoose = require("mongoose");

const cors = require("cors");
const cookieParser = require("cookie-parser");

const holdingsRoutes = require("./routes/holdingsRoutes");
const fundsRoutes = require("./routes/fundsRoutes");
const positionsRoutes = require("./routes/positionsRoutes");
const ordersRoutes = require("./routes/ordersRoutes");
const authRoutes = require("./routes/authRoutes");
const marketRoutes = require("./routes/marketRoutes");

const app = express();

const PORT = process.env.PORT || 3002;
const url = process.env.MONGO_URL;

app.use(express.json());
app.use(cookieParser());

const defaultAllowedOrigins = [
  "http://localhost:5173",
  "http://localhost:5174",
  "https://alpha-trades-alpha.vercel.app",
  "https://dashboard-flame-nine-23.vercel.app",
];
const configuredOrigins = (process.env.CLIENT_ORIGINS || "")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);
const allowedOrigins = [...new Set([...defaultAllowedOrigins, ...configuredOrigins])];
const vercelDeploymentOrigin =
  /^https:\/\/(?:alpha-trades|dashboard)-[a-z0-9-]+-nitinjaiswal69\.vercel\.app$/i;

app.use(cors({
  origin(origin, callback) {
    if (
      !origin ||
      allowedOrigins.includes(origin) ||
      vercelDeploymentOrigin.test(origin)
    ) {
      return callback(null, true);
    }
    console.warn(`Blocked CORS origin: ${origin}`);
    return callback(new Error("Origin not allowed by CORS"));
  },
  credentials: true,
}));

app.use("/auth", authRoutes);

app.use("/holdings", holdingsRoutes);
app.use("/positions", positionsRoutes);
app.use("/orders", ordersRoutes);
app.use("/funds", fundsRoutes);
app.use("/market", marketRoutes);


mongoose
  .connect(url)
  .then(() => {
    console.log("MongoDB connected successfully");

    app.listen(PORT, () => {
      console.log(`App started on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("MongoDB connection failed:", err.message);
  });
