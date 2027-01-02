
import User from "../models/User.js";
import Conversation from "../models/Conversation.js";
import Message from "../models/Message.js";
import KnowledgeBase from "../models/KnowledgeBase.js";

// 1. Get Admin Dashboard Statistics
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

// 2. Get Recent Conversations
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

        return { ...conversation, latestMessage };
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

// 3. Get Complete Conversation Details
export const getAdminConversationDetails = async (req, res) => {
  try {
    const { conversationId } = req.params;

    const conversation = await Conversation.findById(conversationId)
      .populate("user", "name email")
      .populate("knowledgeBase", "title")
      .populate("assignedAdmin", "name email")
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

// 4. Get All Conversations with Search and Filter
export const getAllConversations = async (req, res) => {
  try {
    const { status, search } = req.query;
    const filter = {};

    if (status && ["active", "closed"].includes(status)) {
      filter.status = status;
    }

    if (search?.trim()) {
      const searchRegex = new RegExp(search.trim(), "i");

      const matchingUsers = await User.find({
        $or: [
          { name: searchRegex },
          { email: searchRegex },
        ],
      }).select("_id");

      filter.$or = [
        { title: searchRegex },
        { user: { $in: matchingUsers.map((user) => user._id) } },
      ];
    }

    const conversations = await Conversation.find(filter)
      .populate("user", "name email")
      .populate("knowledgeBase", "title")
      .populate("assignedAdmin", "name email")
      .sort({ updatedAt: -1 })
      .lean();

    const allConversations = await Promise.all(
      conversations.map(async (conversation) => {
        const latestMessage = await Message.findOne({
          conversation: conversation._id,
        })
          .sort({ createdAt: -1 })
          .select("message sender createdAt")
          .lean();

        return { ...conversation, latestMessage };
      })
    );

    return res.status(200).json({
      success: true,
      total: allConversations.length,
      conversations: allConversations,
    });
  } catch (error) {
    console.error("Get All Conversations Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch conversations.",
    });
  }
};

// 5. Update Conversation Status
export const updateConversationStatus = async (req, res) => {
  try {
    const { conversationId } = req.params;
    const { status } = req.body;

    if (!["active", "closed"].includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Status must be active or closed.",
      });
    }

    const conversation = await Conversation.findByIdAndUpdate(
      conversationId,
      { status },
      { new: true, runValidators: true }
    );

    if (!conversation) {
      return res.status(404).json({
        success: false,
        message: "Conversation not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: `Conversation ${status} successfully.`,
      conversation,
    });
  } catch (error) {
    console.error("Update Conversation Status Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to update conversation status.",
    });
  }
};

// 6. Get Human Support Requests
export const getHandoffRequests = async (req, res) => {
  try {
    const conversations = await Conversation.find({
      supportStatus: { $in: ["requested", "assigned"] },
    })
      .populate("user", "name email")
      .populate("knowledgeBase", "title")
      .populate("assignedAdmin", "name email")
      .sort({ handoffRequestedAt: -1 })
      .lean();

    return res.status(200).json({
      success: true,
      total: conversations.length,
      conversations,
    });
  } catch (error) {
    console.error("Get Handoff Requests Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch handoff requests.",
    });
  }
};

// 7. Assign Admin to Conversation
export const assignConversation = async (req, res) => {
  try {
    const { conversationId } = req.params;

    const conversation = await Conversation.findById(conversationId);

    if (!conversation) {
      return res.status(404).json({
        success: false,
        message: "Conversation not found.",
      });
    }

    if (conversation.supportStatus === "resolved") {
      return res.status(400).json({
        success: false,
        message: "Support request already resolved.",
      });
    }

    if (!["requested", "assigned"].includes(conversation.supportStatus)) {
      return res.status(400).json({
        success: false,
        message: "No human support request found.",
      });
    }

    conversation.supportStatus = "assigned";
    conversation.assignedAdmin = req.user._id;

    await conversation.save();

    return res.status(200).json({
      success: true,
      message: "Conversation assigned successfully.",
      conversation,
    });
  } catch (error) {
    console.error("Assign Conversation Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to assign conversation.",
    });
  }
};

// 8. Admin Reply to Customer
export const adminReply = async (req, res) => {
  try {
    const { conversationId } = req.params;
    const { message } = req.body;

    if (typeof message !== "string" || !message.trim()) {
      return res.status(400).json({
        success: false,
        message: "Reply message is required.",
      });
    }

    const conversation = await Conversation.findById(conversationId);

    if (!conversation) {
      return res.status(404).json({
        success: false,
        message: "Conversation not found.",
      });
    }

    if (conversation.supportStatus === "resolved") {
      return res.status(400).json({
        success: false,
        message: "Support request already resolved.",
      });
    }

    if (!["requested", "assigned"].includes(conversation.supportStatus)) {
      return res.status(400).json({
        success: false,
        message: "Human support has not been requested.",
      });
    }

    if (
      conversation.assignedAdmin &&
      conversation.assignedAdmin.toString() !== req.user._id.toString()
    ) {
      return res.status(403).json({
        success: false,
        message: "This conversation is assigned to another admin.",
      });
    }

    conversation.supportStatus = "assigned";
    conversation.assignedAdmin = req.user._id;

    await conversation.save();

    const newMessage = await Message.create({
      conversation: conversation._id,
      sender: "admin",
      message: message.trim(),
    });

    return res.status(201).json({
      success: true,
      message: "Admin reply sent successfully.",
      conversation,
      newMessage,
    });
  } catch (error) {
    console.error("Admin Reply Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to send admin reply.",
    });
  }
};
