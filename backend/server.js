const express = require("express");
const cors = require("cors");
const path = require("path");
require("dotenv").config();
const connectDB = require("./config/db");

const app = express();

// Connect to Database
connectDB();

// Middleware
app.use(express.json());
app.use(cors());
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Global Routes
app.use("/api/products", require("./routes/productRoutes"));
app.use("/api/auth", require("./routes/auth"));
app.use("/api/banners", require("./routes/bannerRoute"));
app.use("/api/blogs", require("./routes/blog"));
app.use("/api/user", require("./routes/userRoutes"));
app.use("/api/admin", require("./routes/admin"));
app.use("/api/orders", require("./routes/orderRoutes"));

// Error handling middleware (example placeholder - can be expanded)
app.use((err, req, res, next) => {
  const statusCode = err.statusCode || (res.statusCode === 200 ? 500 : res.statusCode);
  res.status(statusCode).json({
    message: err.message || "Internal Server Error",
    stack: process.env.NODE_ENV === "production" ? null : err.stack,
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server is running at ${PORT}`));

