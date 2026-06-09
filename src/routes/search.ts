import { Router } from "express";
import { User } from "../models/user";

const router = Router();

router.get("/search", (_req, res) => {
  const pattern = new RegExp(_req.query.search as string);
  res.json({ pattern: pattern.toString() });
});

router.get("/redirect", (req, res) => {
  res.redirect(req.query.next as string);
});

router.post("/header", (req, res) => {
  res.setHeader("X-Custom", req.body.value);
  res.json({ ok: true });
});

router.post("/proxy", async (req, res) => {
  const response = await fetch(req.body.url);
  const data = await response.text();
  res.send(data);
});

router.get("/users", async (req, res) => {
  const users = await (User as any).find({
    $where: `this.name === '${req.query.q}'`,
  });
  res.json(users);
});

export default router;
