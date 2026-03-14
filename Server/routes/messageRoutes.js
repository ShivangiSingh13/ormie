import express from "express";
import Message from "../models/Message.js";
import User from "../models/User.js";

const router = express.Router();

/* SEND A MESSAGE */
router.post("/", async (req, res) => {
  try {
    const { senderId, senderName, receiverId, text } = req.body;
    if (!senderId || !receiverId || !text) return res.status(400).json("Missing fields");
    const msg = await Message.create({ senderId, senderName, receiverId, text });
    res.status(201).json(msg);
  } catch (err) {
    res.status(500).json("Send failed");
  }
});

/* GET INBOX — unique conversations for a user */
router.get("/inbox/:userId", async (req, res) => {
  try {
    const { userId } = req.params;
    const messages = await Message.find({
      $or: [{ senderId: userId }, { receiverId: userId }]
    }).sort({ createdAt: -1 });

    const seen = new Set();
    const conversations = [];
    for (const msg of messages) {
      const otherId = msg.senderId === userId ? msg.receiverId : msg.senderId;
      if (!seen.has(otherId)) {
        seen.add(otherId);
        const other = await User.findById(otherId).select("name avatar");
        if (!other) continue;
        const unread = await Message.countDocuments({ senderId: otherId, receiverId: userId, read: false });
        conversations.push({ user: other, lastMessage: msg, unread });
      }
    }
    res.json(conversations);
  } catch (err) {
    res.status(500).json("Failed to load inbox");
  }
});

/* GET CONVERSATION between two users */
router.get("/conversation/:userId/:otherId", async (req, res) => {
  try {
    const { userId, otherId } = req.params;
    const messages = await Message.find({
      $or: [
        { senderId: userId, receiverId: otherId },
        { senderId: otherId, receiverId: userId }
      ]
    }).sort({ createdAt: 1 });

    // mark received messages as read
    await Message.updateMany({ senderId: otherId, receiverId: userId, read: false }, { read: true });
    res.json(messages);
  } catch (err) {
    res.status(500).json("Failed to load conversation");
  }
});

export default router;
