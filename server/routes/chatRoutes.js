
import express from "express";

import { sendMessage } from "../controllers/chatController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// Send message and receive AI response
router.post("/", protect, sendMessage);

export default router;
