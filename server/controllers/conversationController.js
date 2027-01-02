
import Conversation from "../models/Conversation.js";
import Message from "../models/Message.js";

// @desc Get all conversations of logged-in user
// @route GET /api/chat/conversations
// @access Private

export const getConversations = async (req, res) => {
  try {
    const conversations = await Conversation.find({
      user: req.user._id,
    })
      .populate("knowledgeBase", "title")
      .populate("assignedAdmin", "name email")
      .sort({ updatedAt: -1 });

    return res.status(200).json({
      success: true,
      total: conversations.length,
      conversations,
    });
  } catch (error) {
    console.error("Get Conversations Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch conversations.",
    });
  }
};

// @desc Get messages of a specific conversation
// @route GET /api/chat/conversations/:conversationId
// @access Private

export const getConversationMessages = async (req, res) => {
  try {
    const { conversationId } = req.params;

    const conversation = await Conversation.findOne({
      _id: conversationId,
      user: req.user._id,
    })
      .populate("knowledgeBase", "title")
      .populate("assignedAdmin", "name email");

    if (!conversation) {
      return res.status(404).json({
        success: false,
        message: "Conversation not found.",
      });
    }

    const messages = await Message.find({
      conversation: conversation._id,
    }).sort({ createdAt: 1 });

    return res.status(200).json({
      success: true,
      conversation,
      totalMessages: messages.length,
      messages,
    });
  } catch (error) {
    console.error("Get Conversation Messages Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch conversation messages.",
    });
  }
};

// @desc Request human support
// @route POST /api/chat/conversations/:conversationId/handoff
// @access Private

export const requestHumanSupport = async (req, res) => {
  try {
    const { conversationId } = req.params;

    const conversation = await Conversation.findOne({
      _id: conversationId,
      user: req.user._id,
      status: "active",
    });

    if (!conversation) {
      return res.status(404).json({
        success: false,
        message: "Active conversation not found.",
      });
    }

    // Prevent duplicate requests
    if (conversation.supportStatus === "requested") {
      return res.status(200).json({
        success: true,
        message: "Human support has already been requested.",
        conversation,
      });
    }

    if (conversation.supportStatus === "assigned") {
      return res.status(200).json({
        success: true,
        message: "A human support agent is already handling this conversation.",
        conversation,
      });
    }

    // Update support status
    conversation.supportStatus = "requested";
    conversation.handoffRequestedAt = new Date();

    await conversation.save();

    return res.status(200).json({
      success: true,
      message: "Human support requested successfully.",
      conversation,
    });
  } catch (error) {
    console.error("Human Support Request Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to request human support.",
    });
  }
};
