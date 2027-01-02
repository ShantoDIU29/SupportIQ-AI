
import mongoose from "mongoose";

const conversationSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    knowledgeBase: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "KnowledgeBase",
      required: true,
    },

    title: {
      type: String,
      default: "New Conversation",
      trim: true,
    },

    // Conversation status
    status: {
      type: String,
      enum: ["active", "closed"],
      default: "active",
    },

    // Human support status
    supportStatus: {
      type: String,
      enum: ["ai", "requested", "assigned", "resolved"],
      default: "ai",
    },

    // Admin assigned to this conversation
    assignedAdmin: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },

    // Human support request time
    handoffRequestedAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

const Conversation = mongoose.model(
  "Conversation",
  conversationSchema
);

export default Conversation;
