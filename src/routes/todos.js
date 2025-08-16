import express from "express";
import rateLimit from "express-rate-limit";
import { getDb, ObjectId } from "../db/mongo.js";

const router = express.Router();

// Simple rate limiter for write endpoints
const writeLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 60, // 60 writes per minute per IP
});

router.get("/", async (req, res, next) => {
  try {
    const db = await getDb();
    const col = db.collection(process.env.COLLECTION_NAME || "todos");
    const items = await col.find({}).sort({ createdAt: -1 }).toArray();
    res.render("todos", { items });
  } catch (err) {
    next(err);
  }
});

router.post("/todos", writeLimiter, async (req, res, next) => {
  try {
    const { task } = req.body;
    if (!task || !task.trim()) {
      return res.status(400).json({ ok: false, error: "Task is required" });
    }
    const db = await getDb();
    const col = db.collection(process.env.COLLECTION_NAME || "todos");
    const doc = {
      task: task.trim(),
      completed: false,
      createdAt: new Date()
    };
    const result = await col.insertOne(doc);
    const item = { ...doc, _id: result.insertedId };
    if (req.headers.accept && req.headers.accept.includes("application/json")) {
      res.json({ ok: true, item });
    } else {
      res.redirect("/");
    }
  } catch (err) {
    next(err);
  }
});

router.post("/todos/:id/toggle", writeLimiter, async (req, res, next) => {
  try {
    const id = req.params.id;
    const db = await getDb();
    const col = db.collection(process.env.COLLECTION_NAME || "todos");

    const found = await col.findOne({ _id: new ObjectId(id) });
    if (!found) return res.status(404).json({ ok: false, error: "Not found" });

    await col.updateOne({ _id: found._id }, { $set: { completed: !found.completed } });
    if (req.headers.accept && req.headers.accept.includes("application/json")) {
      res.json({ ok: true });
    } else {
      res.redirect("/");
    }
  } catch (err) {
    next(err);
  }
});

router.post("/todos/:id/delete", writeLimiter, async (req, res, next) => {
  try {
    const id = req.params.id;
    const db = await getDb();
    const col = db.collection(process.env.COLLECTION_NAME || "todos");
    await col.deleteOne({ _id: new ObjectId(id) });
    if (req.headers.accept && req.headers.accept.includes("application/json")) {
      res.json({ ok: true });
    } else {
      res.redirect("/");
    }
  } catch (err) {
    next(err);
  }
});

export default router;
