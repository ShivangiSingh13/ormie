import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String,
  role: { type: String, default: "user" },

  followers: [{ type: String }],
  following: [{ type: String }],
  savedPosts: [{ type: String }],
  likes: [{ type: String }],
  lastActive: { type: Date, default: null },
  avatar: { type: String, default: null },
  website: { type: String, default: null },
  banned: { type: Boolean, default: false }
}, { timestamps: true });

export default mongoose.model("User", userSchema);