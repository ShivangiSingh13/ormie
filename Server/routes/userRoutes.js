import express from "express";
import User from "../models/User.js";
import Post from "../models/Post.js";

const router = express.Router();

const normalizeId = (value) => String(value);

// FOLLOW USER
router.put("/follow/:authorId", async (req,res)=>{
  const { userId } = req.body;
  const { authorId } = req.params;

  if(userId === authorId)
    return res.status(400).json("You cannot follow yourself");

  const user = await User.findById(userId);
  const author = await User.findById(authorId);

  if(!user || !author) return res.status(404).json("User not found");

  // already following?
  if(user.following.includes(authorId))
    return res.status(400).json("Already following");

  user.following.push(authorId);
  author.followers.push(userId);

  await user.save();
  await author.save();

  res.json("Followed");
});

// UNFOLLOW USER
router.put("/unfollow/:authorId", async (req,res)=>{
  const { userId } = req.body;
  const { authorId } = req.params;

  const user = await User.findById(userId);
  const author = await User.findById(authorId);

  if(!user || !author) return res.status(404).json("User not found");

  user.following = user.following.filter(id => id !== authorId);
  author.followers = author.followers.filter(id => id !== userId);

  await user.save();
  await author.save();

  res.json("Unfollowed");
});

// CHECK IF FOLLOWING 
router.get("/isFollowing/:authorId/:userId", async (req,res)=>{
  const { authorId, userId } = req.params;

  const user = await User.findById(userId);
  if(!user) return res.json(false);

  const isFollowing = user.following.includes(authorId);
  res.json(isFollowing);
});

router.get("/leaderboard", async (req,res)=>{
  const users = await User.find()
    .sort({ followersCount:-1 })
    .limit(10);

  res.json(users);
});

/* HEARTBEAT — keeps lastActive fresh so online count works */
router.put("/heartbeat", async (req, res) => {
  const { userId } = req.body;
  if (!userId) return res.status(401).json("Not authenticated");
  try {
    await User.findByIdAndUpdate(userId, { lastActive: new Date() });
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ message: "Heartbeat failed" });
  }
});

/* DELETE ACCOUNT */
router.delete("/:id", async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json({ message: "Account deleted" });
  } catch (err) {
    res.status(500).json({ message: "Delete failed" });
  }
});

router.put("/save/:postId", async (req, res) => {
  try {
    const { userId } = req.body;
    const { postId } = req.params;

    const user = await User.findById(userId);
    const post = await Post.findById(postId);

    if (!user || !post) {
      return res.status(404).json("User or post not found");
    }

    const alreadySaved = user.savedPosts.map(normalizeId).includes(postId);

    if (alreadySaved) {
      user.savedPosts = user.savedPosts.filter((id) => normalizeId(id) !== postId);
      await user.save();
      return res.json({ message: "Post removed from saved posts", saved: false });
    }

    user.savedPosts.push(postId);
    await user.save();

    res.json({ message: "Post saved successfully", saved: true });
  } catch (err) {
    console.log(err);
    res.status(500).json("Save failed");
  }
});

router.get("/saved/:userId", async (req, res) => {
  try {
    const user = await User.findById(req.params.userId).select("savedPosts");

    if (!user) {
      return res.status(404).json("User not found");
    }

    const savedIds = user.savedPosts.map(normalizeId);
    const posts = await Post.find({ _id: { $in: savedIds } }).sort({ createdAt: -1 });
    const postMap = new Map(posts.map((post) => [normalizeId(post._id), post]));
    const savedPosts = savedIds.map((id) => postMap.get(id)).filter(Boolean);

    res.json(savedPosts);
  } catch (err) {
    console.log(err);
    res.status(500).json("Failed to load saved posts");
  }
});

/* PUBLIC PROFILE */
router.get("/profile/:id", async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select("name email role avatar website followers following likes");
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: "Failed to load profile" });
  }
});

/* FOLLOW COUNT */
router.get("/follow-count/:userId", async (req, res) => {
  try {
    const user = await User.findById(req.params.userId).select("followers following");
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json({ followers: user.followers.length, following: user.following.length });
  } catch (err) {
    res.status(500).json({ message: "Failed to load follow count" });
  }
});

/* UPDATE AVATAR */
router.put("/avatar/:userId", async (req, res) => {
  try {
    const { avatarUrl } = req.body;
    const user = await User.findByIdAndUpdate(req.params.userId, { avatar: avatarUrl }, { new: true });
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json({ message: "Avatar updated", avatar: user.avatar });
  } catch (err) {
    res.status(500).json({ message: "Avatar update failed" });
  }
});

/* UPDATE WEBSITE */
router.put("/website/:userId", async (req, res) => {
  try {
    const { website } = req.body;
    const user = await User.findByIdAndUpdate(req.params.userId, { website }, { new: true });
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json({ message: "Website updated", website: user.website });
  } catch (err) {
    res.status(500).json({ message: "Website update failed" });
  }
});

/* LIKE/UNLIKE PROFILE */
router.put("/:id/like-profile", async (req, res) => {
  try {
    const { userId } = req.body;
    const { id } = req.params;

    if (userId === id) {
      return res.status(400).json({ message: "You cannot like your own profile" });
    }

    const user = await User.findById(id);
    if (!user) return res.status(404).json({ message: "User not found" });

    const normalizedUserId = String(userId);
    const alreadyLiked = user.likes.map(normalizeId).includes(normalizedUserId);

    if (alreadyLiked) {
      user.likes = user.likes.filter(id => normalizeId(id) !== normalizedUserId);
      await user.save();
      return res.json({ message: "Profile unliked", likes: user.likes.length, liked: false });
    }

    user.likes.push(userId);
    await user.save();
    res.json({ message: "Profile liked", likes: user.likes.length, liked: true });
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Like failed" });
  }
});

/* GET PROFILE LIKES */
router.get("/:id/likes", async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select("likes");
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json({ likes: user.likes.length });
  } catch (err) {
    res.status(500).json({ message: "Failed to get likes" });
  }
});

export default router;