import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import authRoutes from "./routes/authRoutes.js";


dotenv.config();

const app = express();

/* ---------- Middleware ---------- */
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/api/auth", authRoutes);


/* ---------- Health Check Route ---------- */
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "AI Personal Finance Advisor Backend is running",
  });
});

/* ---------- Routes (will add later) ---------- */
// app.use("/api/auth", authRoutes);
// app.use("/api/transactions", transactionRoutes);
// app.use("/api/insights", insightRoutes);

/* ---------- Global Error Handler ---------- */
app.use((err, req, res, next) => {
  console.error(err.stack);

  res.status(err.statusCode || 500).json({
    success: false,
    message: err.message || "Internal Server Error",
  });
});

export default app;
