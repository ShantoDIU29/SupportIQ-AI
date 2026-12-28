import express from "express";

import { protect } from "../middleware/authMiddleware.js";
import { adminOnly } from "../middleware/adminMiddleware.js";

import {
  getDashboardStats,
  getRecentConversations,
  getAdminConversationDetails,
} from "../controllers/adminController.js";

const router = express.Router();

// Admin Dashboard API
router.get(
  "/dashboard",
  protect,
  adminOnly,
  getDashboardStats
);

// Admin Recent Conversations API
router.get(
  "/conversations",
  protect,
  adminOnly,
  getRecentConversations
);

// Admin Conversation Details API
router.get(
  "/conversations/:conversationId",
  protect,
  adminOnly,
  getAdminConversationDetails
);

export default router;