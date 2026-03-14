import express from "express";
import User from "../models/User.js";
import { sendEmail } from "../config/mailer.js";

const router = express.Router();

const normalizeId = (value) => String(value);

const getUsersByIds = async (ids = []) => {
  const normalizedIds = ids.map(normalizeId);

  if (normalizedIds.length === 0) {
    return [];
  }

  const users = await User.find({ _id: { $in: normalizedIds } }).select("name email role");
  const userMap = new Map(users.map((user) => [normalizeId(user._id), user]));

  return normalizedIds
    .map((id) => userMap.get(id))
    .filter(Boolean);
};

// FOLLOW USER
router.put("/follow/:authorId", async (req, res) => {
  try {
    const { userId } = req.body;
    const { authorId } = req.params;

    if (userId === authorId)
      return res.status(400).json("You cannot follow yourself");

    const user = await User.findById(userId);
    const author = await User.findById(authorId);

    if (!user || !author)
      return res.status(404).json("User not found");

    // already following check
    if (user.following.map(normalizeId).includes(authorId))
      return res.status(400).json("Already following");

    user.following.push(authorId);
    author.followers.push(userId);

    await user.save();
    await author.save();

    // email notification (optional)
    try {
      if (author.email) {
        await sendEmail(
          author.email,
          `${user.name} started following you`,
          `<p>Hi ${author.name},</p><p><b>${user.name}</b> started following you on FormieSync!</p>`
        );
      }
    } catch (e) {}

    res.json("Followed successfully");
  } catch (err) {
    console.log(err);
    res.status(500).json("Follow failed");
  }
});

// UNFOLLOW USER
router.put("/unfollow/:authorId", async (req, res) => {
  try {
    const { userId } = req.body;
    const { authorId } = req.params;

    const user = await User.findById(userId);
    const author = await User.findById(authorId);

    if (!user || !author)
      return res.status(404).json("User not found");

    user.following = user.following.filter((id) => normalizeId(id) !== authorId);
    author.followers = author.followers.filter((id) => normalizeId(id) !== userId);

    await user.save();
    await author.save();

    res.json("Unfollowed successfully");
  } catch (err) {
    console.log(err);
    res.status(500).json("Unfollow failed");
  }
});

// CHECK IF FOLLOWING (VERY IMPORTANT FOR TOGGLE)
router.get("/isFollowing/:authorId/:userId", async (req, res) => {
  try {
    const { authorId, userId } = req.params;
    const user = await User.findById(userId);

    if (!user) return res.json(false);

    const isFollowing = user.following.map(normalizeId).includes(authorId);
    res.json(isFollowing);
  } catch {
    res.json(false);
  }
});

// GET FOLLOWERS LIST (return full user objects)
router.get("/followers/:userId", async (req, res) => {
  try {
    const user = await User.findById(req.params.userId).select("followers");

    if (!user) {
      return res.status(404).json("User not found");
    }

    const followers = await getUsersByIds(user.followers);
    res.json(followers);
  } catch (err) {
    console.log(err);
    res.status(500).json("Failed to load followers");
  }
});

// GET FOLLOWING LIST (return full user objects)
router.get("/following/:userId", async (req, res) => {
  try {
    const user = await User.findById(req.params.userId).select("following");

    if (!user) {
      return res.status(404).json("User not found");
    }

    const following = await getUsersByIds(user.following);
    res.json(following);
  } catch (err) {
    console.log(err);
    res.status(500).json("Failed to load following users");
  }
});

export default router;



