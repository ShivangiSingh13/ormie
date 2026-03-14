import express from "express";
import Comment from "../models/Comment.js";
import Post from "../models/Post.js";
import User from "../models/User.js";
import Notification from "../models/Notification.js";
import { sendEmail } from "../config/mailer.js";

const router = express.Router();

/* ADD COMMENT */
router.post("/", async (req, res) => {
  try {
    const { postId, userId, userName, text, parentId } = req.body;
    const comment = await Comment.create({
      postId,
      userId,
      userName,
      text,
      parentId: parentId || null
    });

    // notify post author
    const post = await Post.findById(postId);
    if (post && post.authorId !== userId) {
      await Notification.create({
        userId: post.authorId,
        text: `${userName} commented on your post`
      });
      // email notification (optional, only if EMAIL_USER env is set)
      try {
        const author = await User.findById(post.authorId).select("email name");
        if (author?.email) {
          await sendEmail(
            author.email,
            `New comment on "${post.title}"`,
            `<p>Hi ${author.name},</p><p><b>${userName}</b> commented on your post <b>${post.title}</b>:</p><blockquote>${text}</blockquote>`
          );
        }
      } catch (e) {}
    }

    res.status(201).json(comment);
  } catch (err) {
    res.status(500).json(err);
  }
});

/* GET COMMENTS OF POST */
router.get("/:postId", async (req, res) => {
  const comments = await Comment.find({ postId: req.params.postId });
  res.json(comments);
});

/* GET COMMENTS WITH REPLIES (nested) */
router.get("/nested/:postId", async (req, res) => {
  try {
    const comments = await Comment.find({ postId: req.params.postId }).lean();
    const topLevel = comments.filter((c) => !c.parentId);
    const commentMap = new Map(comments.map((c) => [String(c._id), { ...c, replies: [] }]));

    comments.forEach((c) => {
      if (c.parentId && commentMap.has(String(c.parentId))) {
        commentMap.get(String(c.parentId)).replies.push(commentMap.get(String(c._id)));
      }
    });

    const nested = topLevel.map((c) => commentMap.get(String(c._id)));
    res.json(nested);
  } catch (err) {
    res.status(500).json(err);
  }
});

/* DELETE COMMENT */
router.delete("/:id", async (req, res) => {
  await Comment.findByIdAndDelete(req.params.id);
  res.json("deleted");
});

/* LIKE / UNLIKE COMMENT */
router.put("/:id/like", async (req, res) => {
  const { userId } = req.body;
  if (!userId) return res.status(401).json("Not authenticated");
  try {
    const comment = await Comment.findById(req.params.id);
    if (!comment) return res.status(404).json("Comment not found");
    if (comment.likes.includes(userId)) {
      comment.likes.pull(userId);
    } else {
      comment.likes.addToSet(userId);
    }
    await comment.save();
    res.json(comment);
  } catch (err) {
    res.status(500).json(err);
  }
});

export default router;
