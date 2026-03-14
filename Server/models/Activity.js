import mongoose from "mongoose";

const activitySchema = new mongoose.Schema({
  userId:String,
  action:String,
  createdAt:{ type:Date, default:Date.now }
},{ timestamps: true });

export default mongoose.model("Activity", activitySchema);
