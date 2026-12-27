
import Conversation from "../models/Conversation.js";
import Message from "../models/Message.js";

// @desc    Get all conversations of logged-in user
// @route   GET /api/chat/conversations
// @access  Private
export const getConversations = async (req, res) => {
  try {
    const conversations = await Conversation.find({
      user: req.user._id,
    })
      .populate("knowledgeBase", "title")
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

// @desc    Get messages of a specific conversation
// @route   GET /api/chat/conversations/:conversationId
// @access  Private
export const getConversationMessages = async (req, res) => {
  try {
    const { conversationId } = req.params;

    const conversation = await Conversation.findOne({
      _id: conversationId,
      user: req.user._id,
    }).populate("knowledgeBase", "title");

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
