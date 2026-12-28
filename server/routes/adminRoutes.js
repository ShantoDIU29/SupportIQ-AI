
import express from "express";

import { protect } from "../middleware/authMiddleware.js";
import { adminOnly } from "../middleware/adminMiddleware.js";
import { getDashboardStats } from "../controllers/adminController.js";

const router = express.Router();

// Admin Dashboard API
router.get(
  "/dashboard",
  protect,
  adminOnly,
  getDashboardStats
);

export default router;
