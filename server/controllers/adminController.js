// Get All Conversations for Admin
export const getAllConversations = async (req, res) => {
  try {
    const { status, search } = req.query;

    const filter = {};

    // Filter by conversation status
    if (status && ["active", "closed"].includes(status)) {
      filter.status = status;
    }

    // Search customer name and email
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

        return {
          ...conversation,
          latestMessage,
        };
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

// Update Conversation Status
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