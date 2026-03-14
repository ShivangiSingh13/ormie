import mongoose from "mongoose";

const commentSchema = new mongoose.Schema({
  postId: String,
  text: String,
  userName: String,
  userId: String,
  parentId: { type: String, default: null },
  likes: { type: [String], default: [] },
  createdAt: {
    type: Date,
    default: Date.now
  }
}, { timestamps: true });

const Comment = mongoose.model("Comment", commentSchema);
export default Comment;