import express from "express";
import helmet from "helmet";
import cors from "cors";
import morgan from "morgan";
import accountsRouter from "./routes/accounts.js";
import errorHandler from "./middleware/errorHandler.js";
import { correlationMiddleware } from "./middleware/logger.js";
import config from "./config/index.js";

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json({ limit: "1mb" }));
app.use(morgan("combined"));
app.use(correlationMiddleware);

app.get("/", (req, res) => res.json({ app: config.appName, version: config.apiVersion }));

app.use(`/api/${config.apiVersion}`, accountsRouter);

// health endpoints similar to legacy but simplified
app.get("/alive", (req, res) => res.status(200).send("UP"));
app.get("/ready", (req, res) => res.status(200).send("UP"));

// Error handler must be last
app.use(errorHandler);

export default app;
