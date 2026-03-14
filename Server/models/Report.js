import mongoose from "mongoose";

export default mongoose.model("Report", new mongoose.Schema({
  postId:String,
  reason:String,
  createdAt:{type:Date,default:Date.now}
}, {timestamps:true}));
