import express from "express";
import cors from "cors";
import depositRoutes from "./routes/deposit.js";
import withdrawalRoutes from "./routes/withdrawal.js";
import webhookRoutes from "./routes/webhook.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/deposit", depositRoutes);
app.use("/api/withdrawal", withdrawalRoutes);
app.use("/api/paykassma", webhookRoutes);

export default app;
