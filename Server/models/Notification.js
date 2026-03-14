import mongoose from "mongoose";

const notificationSchema = new mongoose.Schema({
  userId: String,
  text: String,
  isRead: { type: Boolean, default: false }
}, { timestamps: true });

export default mongoose.model("Notification", notificationSchema);