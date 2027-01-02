
import express from "express";

import { protect } from "../middleware/authMiddleware.js";
import { adminOnly } from "../middleware/adminMiddleware.js";

import {
  getDashboardStats,
  getRecentConversations,
  getAdminConversationDetails,
  getAllConversations,
  updateConversationStatus,
  getHandoffRequests,
  assignConversation,
  adminReply,
} from "../controllers/adminController.js";

const router = express.Router();

// Admin Dashboard
router.get("/dashboard", protect, adminOnly, getDashboardStats);

// Recent Conversations
router.get("/conversations", protect, adminOnly, getRecentConversations);

// All Conversations
router.get("/conversations/all", protect, adminOnly, getAllConversations);

// Human Support Requests
router.get("/handoffs", protect, adminOnly, getHandoffRequests);

// Assign Admin
router.patch(
  "/conversations/:conversationId/assign",
  protect,
  adminOnly,
  assignConversation
);

// Admin Reply
router.post(
  "/conversations/:conversationId/reply",
  protect,
  adminOnly,
  adminReply
);

// Update Conversation Status
router.patch(
  "/conversations/:conversationId/status",
  protect,
  adminOnly,
  updateConversationStatus
);

// Conversation Details
router.get(
  "/conversations/:conversationId",
  protect,
  adminOnly,
  getAdminConversationDetails
);

export default router;
