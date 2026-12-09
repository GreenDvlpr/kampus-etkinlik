import express from "express";
import cors from "cors";
import authRoutes from "./routes/auth-routes.js";
import eventRoutes from "./routes/event-routes.js";

const app = express();

app.use(cors({ origin: process.env.CORS_ORIGIN }));
app.use(express.json()); // body -> req.body

// Adım 4: Health-check endpoint'i (route'lardan önce)
app.get("/health", (req, res) => {
  res.json({
    status: "ok",
    time: new Date().toISOString(),
    student: "2416501428"
  });
});

app.use("/auth", authRoutes);
app.use("/events", eventRoutes);

// Eşleşmeyen rotalar için 404
app.use((req, res) => {
  res.status(404).json({
    error: { message: "Route not found" }
  });
});

// Adım 8: Beklenmeyen hatalar için hata yakalayıcı middleware (4 parametre)
app.use((err, req, res, next) => {
  console.error(err.message);
  res.status(500).json({
    error: { message: "Server error" }
  });
});

export default app;
