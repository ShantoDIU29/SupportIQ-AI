import express from "express";
import upload from "../middleware/uploadMiddleware.js";
import { protect } from "../middleware/authMiddleware.js";
import { adminOnly } from "../middleware/adminMiddleware.js";
import {
  uploadKnowledge,
  getAllKnowledge,
  deleteKnowledge,
} from "../controllers/knowledgeController.js";
const router = express.Router();
// Get all knowledge documents (Admin only)
router.get("/", protect, adminOnly, getAllKnowledge);
// Delete knowledge document (Admin only)
router.delete("/:id", protect, adminOnly, deleteKnowledge);
// Admin PDF Upload API
router.post(
  "/upload",
  protect,
  adminOnly,
  upload.single("file"),
  uploadKnowledge
);

export default router;