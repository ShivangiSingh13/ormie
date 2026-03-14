import express from "express";
import Post from "../models/Post.js";
import Comment from "../models/Comment.js";
const router = express.Router();

/* DELETE ANY COMMENT */
router.delete("/comment/:id", async (req,res)=>{
  await Comment.findByIdAndDelete(req.params.id);
  res.json("Comment removed");
});

/* DELETE ANY POST */
router.delete("/post/:id", async (req,res)=>{
  await Post.findByIdAndDelete(req.params.id);
  res.json("Post removed");
});

export default router;