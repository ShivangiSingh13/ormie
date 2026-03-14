import express from "express";
import User from "../models/User.js";

const router = express.Router();

/* REGISTER */
router.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const normalizedEmail = (email || "").trim().toLowerCase();
    const normalizedPassword = (password || "").trim();
    const normalizedName = (name || "").trim();

    if (!normalizedName || !normalizedEmail || !normalizedPassword) {
      return res.status(400).json({ message: "Name, email and password are required" });
    }

    const userExists = await User.findOne({ email: normalizedEmail });
    if (userExists) {
      if (userExists.password === normalizedPassword) {
        return res.status(200).json({
          token: "dummy-token",
          user: {
            _id: userExists._id,
            name: userExists.name,
            email: userExists.email,
            role: userExists.role
          },
          message: "Account already exists. Logged in with existing account."
        });
      }

      return res.status(400).json({ message: "User already exists. Try login or use same password." });
    }

    const newUser = await User.create({
      name: normalizedName,
      email: normalizedEmail,
      password: normalizedPassword,
      role: normalizedEmail === "admin@gmail.com" ? "admin" : "user"
    });

    // RETURN USER DATA
    res.json({
      token: "dummy-jwt-token",
      user: {
        _id: newUser._id,
        name: newUser.name,
        email: newUser.email,
        role: newUser.role
      }
    });

  } catch (error) {
    res.status(500).json(error);
  }
});

/* LOGIN */
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const normalizedEmail = (email || "").trim().toLowerCase();
    const normalizedPassword = (password || "").trim();

    if (!normalizedEmail || !normalizedPassword) {
      return res.status(400).json({ message: "Email and password are required" });
    }

    const user = await User.findOne({ email: normalizedEmail, password: normalizedPassword });
    if (!user) {
      return res.status(401).json({ message: "Invalid credentials" });
    }
    if (user.banned) {
      return res.status(403).json({ message: "Your account has been banned" });
    }
    res.json({
      token: "dummy-token",
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        followers: user.followers,
        following: user.following,
        savedPosts: user.savedPosts
      }
    });
  } catch (error) {
    res.status(500).json(error);
  }
});

/* LOGOUT */
router.post("/logout", (req, res) => {
  res.json({ message: "Logged out successfully" });
});

/* CHANGE PASSWORD */
router.put("/change-password", async (req, res) => {
  try {
    const { userId, oldPassword, newPassword } = req.body;
    if (!userId || !oldPassword || !newPassword) {
      return res.status(400).json({ message: "All fields are required" });
    }
    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ message: "User not found" });
    if (user.password !== oldPassword.trim()) {
      return res.status(401).json({ message: "Current password is incorrect" });
    }
    user.password = newPassword.trim();
    await user.save();
    res.json({ message: "Password updated successfully" });
  } catch (err) {
    res.status(500).json({ message: "Change password failed" });
  }
});

/* RESET PASSWORD */
router.post("/reset-password", (req, res) => {
  res.json({ message: "Password reset link sent" });
});

export default router;
