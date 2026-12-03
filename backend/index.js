
require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const cookieParser = require("cookie-parser");

const app = express();

app.use(express.json());
app.use(cookieParser());
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));

// Routes
app.use("/auth", require("./routes/authRoutes"));
app.use("/holdings", require("./routes/holdingsRoutes"));
app.use("/funds", require("./routes/fundsRoutes"));
app.use("/positions", require("./routes/positionsRoutes"));
app.use("/orders", require("./routes/ordersRoutes"));
app.use("/market", require("./routes/marketRoutes"));

// MongoDB connection
mongoose.connect(process.env.MONGO_URL)
    .then(() => {
        console.log("MongoDB connected");

        app.listen(3002, () => {
            console.log("Server running on port 3002");
        });
    })
    .catch(err => console.log(err));
