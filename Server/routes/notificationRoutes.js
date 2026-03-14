import express from "express";
import Notification from "../models/Notification.js";

const router = express.Router();

/* GET USER NOTIFICATIONS */
router.get("/:userId", async (req,res)=>{
  const data = await Notification.find({ userId: req.params.userId })
    .sort({ createdAt: -1 });
  res.json(data);
});

/* MARK ALL READ (delete) */
router.put("/read/:userId", async (req,res)=>{
  await Notification.deleteMany({ userId: req.params.userId });
  res.json("cleared");
});

export default router;
