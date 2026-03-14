import express from "express";
import Post from "../models/Post.js";
const router = express.Router();

// GET posts by category
router.get("/:category", async (req,res)=>{
  try {
    const posts = await Post.find({ category: req.params.category });
    res.json(posts);
  } catch (err) {
    res.status(500).json(err);
  }
});

export default router;

