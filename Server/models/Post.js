import mongoose from "mongoose";

const postSchema = new mongoose.Schema({
  title: String,
  description: String,
  imageUrl: String,
  linkUrl: String,
  category: { type: String, default: "General" }, 
  authorId: String,
  userName: String,
  // store voter IDs so we can enforce one‑vote‑per‑user and allow un‑votes
  likes: { type: [String], default: [] },
  dislikes: { type: [String], default: [] },
  tags: { type: [String], default: [] },
  views: { type: Number, default: 0 },
  pinned: { type: Boolean, default: false },
}, { timestamps: true });

const Post = mongoose.model("Post", postSchema);
export default Post;
