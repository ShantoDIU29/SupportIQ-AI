
import User from "../models/User.js";
import Conversation from "../models/Conversation.js";
import Message from "../models/Message.js";
import KnowledgeBase from "../models/KnowledgeBase.js";

// Get Admin Dashboard Statistics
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

    return res.status(200).json({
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

    return res.status(500).json({
      success: false,
      message: "Failed to fetch admin dashboard data",
    });
  }
};

// Get Recent Conversations for Admin
export const getRecentConversations = async (req, res) => {
  try {
    const conversations = await Conversation.find()
      .populate("user", "name email")
      .populate("knowledgeBase", "title")
      .sort({ updatedAt: -1 })
      .limit(5)
      .lean();

    const recentConversations = await Promise.all(
      conversations.map(async (conversation) => {
        const latestMessage = await Message.findOne({
          conversation: conversation._id,
        })
          .sort({ createdAt: -1 })
          .select("message sender createdAt")
          .lean();

        return {
          ...conversation,
          latestMessage,
        };
      })
    );

    return res.status(200).json({
      success: true,
      total: recentConversations.length,
      conversations: recentConversations,
    });
  } catch (error) {
    console.error("Recent Conversations Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch recent conversations.",
    });
  }
};
// Get Complete Conversation Details for Admin
export const getAdminConversationDetails = async (req, res) => {
  try {
    const { conversationId } = req.params;

    const conversation = await Conversation.findById(conversationId)
      .populate("user", "name email")
      .populate("knowledgeBase", "title")
      .lean();

    if (!conversation) {
      return res.status(404).json({
        success: false,
        message: "Conversation not found.",
      });
    }

    const messages = await Message.find({
      conversation: conversationId,
    })
      .sort({ createdAt: 1 })
      .lean();

    return res.status(200).json({
      success: true,
      message: "Conversation details fetched successfully.",
      conversation,
      totalMessages: messages.length,
      messages,
    });
  } catch (error) {
    console.error("Admin Conversation Details Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch conversation details.",
    });
  }
};