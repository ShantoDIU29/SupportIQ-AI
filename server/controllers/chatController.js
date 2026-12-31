
import Conversation from "../models/Conversation.js";
import Message from "../models/Message.js";
import KnowledgeBase from "../models/KnowledgeBase.js";

import retrieveRelevantChunks from "../services/rag/retrievalService.js";
import generateAnswer from "../services/ai/answerService.js";

// @desc Send a customer message and get AI response
// @route POST /api/chat
// @access Private

export const sendMessage = async (req, res) => {
  try {
    const { question, knowledgeBaseId, conversationId } = req.body;

    // Validate question
    if (!question || !question.trim()) {
      return res.status(400).json({
        success: false,
        message: "Question is required.",
      });
    }

    // Validate Knowledge Base ID
    if (!knowledgeBaseId) {
      return res.status(400).json({
        success: false,
        message: "Knowledge Base ID is required.",
      });
    }

    // Find completed Knowledge Base
    const knowledgeBase = await KnowledgeBase.findOne({
      _id: knowledgeBaseId,
      status: "completed",
    }).select("title fileName");

    if (!knowledgeBase) {
      return res.status(404).json({
        success: false,
        message: "Knowledge Base not found or not processed yet.",
      });
    }

    // Find or create conversation
    let conversation;

    if (conversationId) {
      conversation = await Conversation.findOne({
        _id: conversationId,
        user: req.user._id,
        knowledgeBase: knowledgeBaseId,
        status: "active",
      });

      if (!conversation) {
        return res.status(404).json({
          success: false,
          message: "Active conversation not found.",
        });
      }
    } else {
      conversation = await Conversation.create({
        user: req.user._id,
        knowledgeBase: knowledgeBaseId,
        title: question.trim().slice(0, 60),
      });
    }

    // Save customer message
    const customerMessage = await Message.create({
      conversation: conversation._id,
      sender: "customer",
      message: question.trim(),
    });

    // Retrieve relevant knowledge chunks
    const relevantChunks = await retrieveRelevantChunks(
      question,
      knowledgeBaseId,
      3
    );

    // Generate AI answer
    const answer = await generateAnswer(question, relevantChunks);

    // Prepare source references
    const sources = relevantChunks.map((chunk) => ({
      chunkId: chunk._id,
      chunkIndex: chunk.chunkIndex,
      documentId: knowledgeBase._id,
      documentTitle: knowledgeBase.title,
      fileName: knowledgeBase.fileName,
    }));

    // Save AI response
    const aiMessage = await Message.create({
      conversation: conversation._id,
      sender: "ai",
      message: answer,
      sources: relevantChunks.map((chunk) => chunk._id),
    });

    return res.status(200).json({
      success: true,
      message: "AI response generated successfully.",
      conversationId: conversation._id,
      customerMessage,
      aiMessage,
      sources,
    });
  } catch (error) {
    console.error("Chat Controller Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to generate AI response.",
    });
  }
};
