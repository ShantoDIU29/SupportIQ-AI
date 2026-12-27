
import mongoose from "mongoose";

const messageSchema = new mongoose.Schema(
  {
    conversation: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Conversation",
      required: true,
    },
    sender: {
      type: String,
      enum: ["customer", "ai", "admin"],
      required: true,
    },
    message: {
      type: String,
      required: true,
      trim: true,
    },
    sources: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "KnowledgeChunk",
      },
    ],
  },
  { timestamps: true }
);

const Message = mongoose.model("Message", messageSchema);

export default Message;
