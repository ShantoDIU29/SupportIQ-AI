
import express from "express";

import { sendMessage } from "../controllers/chatController.js";

import {
  getConversations,
  getConversationMessages,
  requestHumanSupport,
} from "../controllers/conversationController.js";

import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// Send customer message and receive AI response
router.post("/", protect, sendMessage);

// Get all conversations
router.get("/conversations", protect, getConversations);

// Get messages from a specific conversation
router.get(
  "/conversations/:conversationId",
  protect,
  getConversationMessages
);
// Request Human Support
router.post(
  "/conversations/:conversationId/handoff",
  protect,
  requestHumanSupport
);

export default router;
