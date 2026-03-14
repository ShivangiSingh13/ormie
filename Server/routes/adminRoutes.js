import express from "express";
import User from "../models/User.js";
import Post from "../models/Post.js";
import Comment from "../models/Comment.js";
import Report from "../models/Report.js";

const router = express.Router();

router.get("/reports", async (req, res) => {
  try {
    const reports = await Report.find().sort({ createdAt: -1 }).lean();
    const postIds = [...new Set(reports.map((report) => report.postId).filter(Boolean))];
    const posts = await Post.find({ _id: { $in: postIds } }).select("title description userName").lean();
    const postMap = new Map(posts.map((post) => [String(post._id), post]));

    const enrichedReports = reports.map((report) => ({
      ...report,
      post: postMap.get(String(report.postId)) || null,
    }));

    res.json(enrichedReports);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch reports" });
  }
});

router.delete("/reports/:reportId/dismiss", async (req, res) => {
  try {
    const report = await Report.findByIdAndDelete(req.params.reportId);

    if (!report) {
      return res.status(404).json({ message: "Report not found" });
    }

    res.json({ message: "Report dismissed" });
  } catch (err) {
    res.status(500).json({ message: "Failed to dismiss report" });
  }
});

router.delete("/reports/:reportId/delete-post", async (req, res) => {
  try {
    const report = await Report.findById(req.params.reportId);

    if (!report) {
      return res.status(404).json({ message: "Report not found" });
    }

    await Post.findByIdAndDelete(report.postId);
    await Report.deleteMany({ postId: report.postId });

    res.json({ message: "Reported post deleted" });
  } catch (err) {
    res.status(500).json({ message: "Failed to delete reported post" });
  }
});

/* ADMIN: DELETE ANY POST */
router.delete("/delete-post/:id", async (req, res) => {
  try {
    await Post.findByIdAndDelete(req.params.id);
    res.json({ message: "Post deleted by admin" });
  } catch (err) {
    res.status(500).json({ message: "Failed to delete post" });
  }
});

/* ADMIN: PLATFORM STATISTICS */
router.get("/stats", async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalPosts = await Post.countDocuments();
    const totalComments = await Comment.countDocuments();
    const totalReports = await Report.countDocuments();
    const twoMinutesAgo = new Date(Date.now() - 2 * 60 * 1000);
    const onlineUsers = await User.countDocuments({ lastActive: { $gte: twoMinutesAgo } });

    res.json({
      totalUsers,
      totalPosts,
      totalComments,
      totalReports,
      onlineUsers
    });
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch stats" });
  }
});

/* ADMIN: GET ALL USERS*/
router.get("/users", async (req, res) => {
  try {
    const users = await User.find().select("-password"); // hide passwords
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch users" });
  }
});

/* ADMIN: PIN / UNPIN POST */
router.put("/pin-post/:id", async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: "Post not found" });
    post.pinned = !post.pinned;
    await post.save();
    res.json({ message: post.pinned ? "Post pinned" : "Post unpinned", pinned: post.pinned });
  } catch (err) {
    res.status(500).json({ message: "Pin action failed" });
  }
});

/* ADMIN: BAN / UNBAN USER */
router.put("/ban-user/:id", async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: "User not found" });
    user.banned = !user.banned;
    await user.save();
    res.json({ message: user.banned ? "User banned" : "User unbanned", banned: user.banned });
  } catch (err) {
    res.status(500).json({ message: "Ban action failed" });
  }
});

export default router;