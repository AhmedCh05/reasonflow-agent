import express from "express";
import cors from "cors";
import analyzeRouter from "./routes/analyze.js";
import healthRouter  from "./routes/health.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api", analyzeRouter);
app.use("/api", healthRouter);

export default app;
