import express from "express";
import multer from "multer";
const router = express.Router();

const upload = multer({ dest:"uploads/" });

router.post("/", upload.single("file"), (req,res)=>{
  if (!req.file) return res.status(400).json({ message: "No file uploaded" });
  res.json({ filename: req.file.filename, imageUrl:`http://localhost:5000/uploads/${req.file.filename}` });
});

export default router;
