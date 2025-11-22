require("dotenv").config();
const express = require("express");
const cookieParser = require("cookie-parser");
const cors = require("cors");

const connectDB = require("./config/db");
const authRoutes = require("./routes/auth");
const protectedRoutes = require("./routes/protected");

const app = express();

const PORT = process.env.PORT || 5000;

connectDB(process.env.MONGO_URI);

// Middlewares
app.use(express.json());
app.use(cookieParser());

// CORS - allow credentials for cookies
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

// Basic health
app.get("/", (req, res) => res.send("API running"));

// Routes
app.use("/api/auth", authRoutes);
app.use("/api", protectedRoutes);

// Global error handler (simple)
app.use((err, req, res, next) => {
  console.error("Unhandled error:", err);
  res.status(500).json({ msg: "Server error" });
});

app.listen(PORT, () => console.log(`Server listening on port ${PORT}`));