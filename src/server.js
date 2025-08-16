import express from "express";
import dotenv from "dotenv";
import helmet from "helmet";
import cors from "cors";
import morgan from "morgan";
import path from "path";
import { fileURLToPath } from "url";
import todosRouter from "./routes/todos.js";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// Security & basics
app.use(helmet());
app.use(cors({ origin: true }));
app.use(morgan("dev"));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Static assets
app.use(express.static(path.join(__dirname, "..", "public")));

// Views
app.set("views", path.join(__dirname, "..", "views"));
app.set("view engine", "ejs");

// Routes
app.use("/", todosRouter);

// Health
app.get("/health", (req, res) => res.json({ ok: true }));

// Error handler
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  console.error(err);
  const msg = process.env.NODE_ENV === "production" ? "Server error" : err.message;
  if (req.headers.accept && req.headers.accept.includes("application/json")) {
    res.status(500).json({ ok: false, error: msg });
  } else {
    res.status(500).send(`<h1>Server Error</h1><pre>${msg}</pre>`);
  }
});

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`✅ Server listening on http://localhost:${port}`);
});
