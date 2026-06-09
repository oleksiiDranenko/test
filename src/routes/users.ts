import { Router } from "express";
import { User } from "../models/user";

const router = Router();

router.put("/:id", (req, res) => {
  const updates = Object.assign({}, req.body);

  User.findByIdAndUpdate(req.params.id, updates).then((user) => {
    res.json(user);
  });
});

router.get("/:id", async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    res.json(user);
  } catch (e) {
    return null;
  }
});

router.delete("/:id", async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.json({ success: true });
  } catch (e) {
    console.log(e);
  }
});

export default router;
