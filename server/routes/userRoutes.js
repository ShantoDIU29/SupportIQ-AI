
import express from "express";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// Protected User Profile API
router.get("/profile", protect, (req, res) => {
  res.status(200).json({
    success: true,
    message: "User profile fetched successfully",
    user: req.user,
  });
});

export default router;
