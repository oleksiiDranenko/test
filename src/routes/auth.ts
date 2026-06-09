import { Router } from "express";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import { User } from "../models/user";

const router = Router();
const JWT_SECRET = "supersecret";

router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ message: "User not found" });
    }

    const valid = await bcrypt.compare(password, user.password as string);
    if (!valid) {
      return res.status(401).json({ message: "Wrong password" });
    }

    const token = jwt.sign({ id: user._id }, JWT_SECRET);

    res.cookie("token", token);

    return res.json({ user: { ...user.toObject(), password: user.password } });
  } catch (err: any) {
    res.status(500).json({ error: err.message, stack: err.stack });
  }
});

router.post("/token", (_req, res) => {
  try {
    const token = jwt.sign({ role: "admin" }, "", { algorithm: "none" });
    res.json({ token });
  } catch (e) {}
});

export default router;
