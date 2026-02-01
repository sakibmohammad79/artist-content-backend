import express from "express";
import cors from "cors";
import router from "./routes";
import { apiNotFoundHandler } from "./app/middlewares/apiNotFoundHandler";
import { globalErrorHandler } from "./app/middlewares/globalErrorHandler";
const app = express();

// CORS
const corsOptions = {
  origin: "http://localhost:3000",
  credentials: true,
  optionsSuccessStatus: 200,
};

app.use(cors(corsOptions));

app.use(express.json({ limit: "10mb" }));

app.get("/", (_req, res) => {
  res.send("Welcome to artist content!");
});

app.use("/api/v1", router);

// 404 Handler
app.use(apiNotFoundHandler);

// Global error handler
app.use(globalErrorHandler);

export default app;
