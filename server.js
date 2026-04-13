require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

// Middleware
app.use(express.json());
app.use(cors());

// Routes
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/products", require("./routes/productRoutes"));

// Static folder for images
app.use("/uploads", express.static("uploads"));

// Payment API
app.post("/api/payment", (req, res) => {
    const { amount } = req.body;

    if (!amount || amount <= 0) {
        return res.status(400).json({ status: "failed", message: "Invalid amount" });
    }

    res.json({ status: "success", message: "Payment successful" });
});

// Default route
app.get("/", (req, res) => {
    res.send("API Running...");
});

// DB Connection
mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

// Server
app.listen(process.env.PORT, () =>
    console.log(`Server running on port ${process.env.PORT}`)
);