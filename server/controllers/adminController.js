
import User from "../models/User.js";
import Conversation from "../models/Conversation.js";
import Message from "../models/Message.js";
import KnowledgeBase from "../models/KnowledgeBase.js";

export const getDashboardStats = async (req, res) => {
  try {
    const [
      totalUsers,
      totalAdmins,
      totalCustomers,
      totalConversations,
      activeConversations,
      totalMessages,
      totalKnowledgeBases,
    ] = await Promise.all([
      User.countDocuments(),

      User.countDocuments({ role: "admin" }),

      User.countDocuments({ role: "customer" }),

      Conversation.countDocuments(),

      Conversation.countDocuments({ status: "active" }),

      Message.countDocuments(),

      KnowledgeBase.countDocuments(),
    ]);

    res.status(200).json({
      success: true,
      message: "Admin dashboard data fetched successfully",
      stats: {
        totalUsers,
        totalAdmins,
        totalCustomers,
        totalConversations,
        activeConversations,
        totalMessages,
        totalKnowledgeBases,
      },
    });
  } catch (error) {
    console.error("Admin Dashboard Error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch admin dashboard data",
    });
  }
};
