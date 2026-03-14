import express from "express";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";

import connectDB from "./config/db.js";

import uploadRoutes from "./routes/uploadRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import forumRoutes from "./routes/forumRoutes.js";
// temporary in-memory user router removed
import reportRoutes from "./routes/reportRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
import categoryRoutes from "./routes/categoryRoutes.js";
import searchRoutes from "./routes/searchRoutes.js";
import notificationRoutes from "./routes/notificationRoutes.js";
import modRoutes from "./routes/modRoutes.js";
import commentRoutes from "./routes/commentRoutes.js";
import followRoutes from "./routes/followRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import messageRoutes from "./routes/messageRoutes.js";

const app = express();
connectDB();

app.use(cors());
app.use(express.json());

/* API ROUTES */
app.use("/api/auth", authRoutes);
app.use("/api/forum", forumRoutes);
app.use("/api/report", reportRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/search", searchRoutes);
app.use("/api/notifications", notificationRoutes);
app.use("/api/mod", modRoutes);
app.use("/api/comments", commentRoutes);
// follow endpoints from followRoutes and userRoutes are now available under /api/users
app.use("/api/users", followRoutes);
app.use("/api/users", userRoutes);
app.use("/api/users", messageRoutes);
app.use("/api/upload", uploadRoutes);

/* STATIC UPLOADS */
app.use("/uploads", express.static("uploads"));

/* ROOT CHECK */
app.get("/api", (req, res) => {
  res.send("API running 🚀");
});

/* ------------------ REACT BUILD (EXPRESS v5 FIX) ------------------ */

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const clientPath = path.join(__dirname, "../client/dist");

app.use(express.static(clientPath));

/* ⚠️ IMPORTANT: This replaces app.get("*") */
app.use((req, res) => {
  res.sendFile(path.join(clientPath, "index.html"));
});

/* START SERVER */
app.listen(5000, () => {
  console.log("Server running on port 5000");
});
