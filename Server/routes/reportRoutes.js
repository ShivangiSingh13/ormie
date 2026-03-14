import express from "express";
import Report from "../models/Report.js";

const router = express.Router();

router.post("/", async(req,res)=>{
  const report = await Report.create(req.body);
  res.json(report);
});

router.get("/", async(req,res)=>{
  const reports = await Report.find();
  res.json(reports);
});

export default router;