const { rateLimit } = require("express-rate-limit");
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const mongoose = require("mongoose");

const authRoutes = require("./routes/authRoutes");
const incidentRoutes = require("./routes/incidentRoutes");

const errorHandler =
    require("./middleware/errorMiddleware");

const app = express();

// Global middleware
app.use(helmet());
app.use(cors());
app.use(express.json({ limit: "1mb" }));

// Health check
app.get("/api/health", (req, res) => {
    const isConnected =
        mongoose.connection.readyState === 1;

    res.status(isConnected ? 200 : 503).json({
        success: isConnected,
        message: "CloudOps API is running",
        database: isConnected
            ? "Connected"
            : "Disconnected",
        timestamp: new Date().toISOString()
    });
});

// Authentication routes

const authLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 50,
    standardHeaders: "draft-8",
    legacyHeaders: false,
    message: {
        success: false,
        message: "Too many requests. Try again later."
    }
});

app.use("/api/auth", authLimiter, authRoutes);
app.use("/api/incidents", incidentRoutes);

// Unknown routes
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "Route not found"
    });
});

// Centralized error handling
app.use(errorHandler);

module.exports = app;
