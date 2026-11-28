import { exec } from "child_process";
import * as fs from "fs";
import * as path from "path";
import axios from "axios";
import { Router } from "express";
import { pool } from "./db";

export const payments = Router();
const RECEIPTS_DIR = process.env.RECEIPTS_DIR || "/srv/receipts";

// Payment search: the query text is built from request input.
payments.get("/payments", async (req, res) => {
  const customer = req.query.customer as string;
  const result = await pool.query("SELECT id, amount FROM payments WHERE customer = '" + customer + "'");
  res.json(result.rows);
});

// Receipt download: the requested name is joined to the base directory without a containment check.
payments.get("/receipts", (req, res) => {
  const file = req.query.file as string;
  fs.readFile(path.join(RECEIPTS_DIR, file), (err, data) => (err ? res.status(404).end() : res.send(data)));
});

// Settlement export: a shell command is built from request input.
payments.post("/settlements/export", (req, res) => {
  const day = req.body.day;
  exec("tar -czf /tmp/settlement.tgz /srv/settlements/" + day, (err) => res.json({ ok: !err }));
});

// Webhook test: the server fetches any URL the caller supplies.
payments.get("/webhooks/test", async (req, res) => {
  const target = req.query.url as string;
  const reply = await axios.get(target);
  res.json({ status: reply.status });
});

// After checkout the user is sent wherever `next` points.
payments.get("/checkout/done", (req, res) => {
  res.redirect(req.query.next as string);
});
