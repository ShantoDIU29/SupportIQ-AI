
import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import { adminOnly } from "../middleware/adminMiddleware.js";
import User from "../models/User.js";

const router = express.Router();

// Admin Dashboard API
router.get("/dashboard", protect, adminOnly, async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();

    const totalAdmins = await User.countDocuments({
      role: "admin",
    });

    const totalCustomers = await User.countDocuments({
      role: "customer",
    });

    res.status(200).json({
      success: true,
      message: "Admin dashboard data fetched successfully",
      stats: {
        totalUsers,
        totalAdmins,
        totalCustomers,
      },
    });
  } catch (error) {
    console.error("Admin Dashboard Error:", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to fetch admin dashboard data",
    });
  }
});

export default router;
