
import KnowledgeBase from "../models/KnowledgeBase.js";
import KnowledgeChunk from "../models/KnowledgeChunk.js";

import processKnowledgeBase from "../services/rag/knowledgeProcessingService.js";

import fs from "fs/promises";
import path from "path";

// Upload and Process Knowledge PDF
export const uploadKnowledge = async (req, res) => {
  let uploadedFilePath = null;
  let document = null;

  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Please upload a PDF file.",
      });
    }

    uploadedFilePath = req.file.path;

    const { title, description } = req.body;

    if (!title || !title.trim()) {
      await fs.unlink(uploadedFilePath).catch(() => {});

      return res.status(400).json({
        success: false,
        message: "Document title is required.",
      });
    }

    // Step 1: Save document information
    document = await KnowledgeBase.create({
      title: title.trim(),
      description: description || "",
      fileName: req.file.originalname,
      filePath: req.file.path,
      fileType: req.file.mimetype,
      fileSize: req.file.size,
      uploadedBy: req.user._id,
      status: "processing",
    });

    console.log("Knowledge document uploaded:", document.title);

    // Step 2: Start RAG processing
    const processingResult = await processKnowledgeBase(
      document._id
    );

    // Step 3: Get updated document
    const updatedDocument = await KnowledgeBase.findById(
      document._id
    ).populate("uploadedBy", "name email");

    if (!processingResult.success) {
      return res.status(201).json({
        success: true,
        processingSuccess: false,
        message:
          "PDF uploaded, but knowledge processing failed.",
        processingError: processingResult.message,
        document: updatedDocument,
      });
    }

    return res.status(201).json({
      success: true,
      processingSuccess: true,
      message: "PDF uploaded and processed successfully.",
      totalChunks: processingResult.totalChunks,
      document: updatedDocument,
    });
  } catch (error) {
    console.error("Upload Knowledge Error:", error.message);

    // Clean up only when document creation failed
    if (!document && uploadedFilePath) {
      await fs.unlink(uploadedFilePath).catch(() => {});
    }

    return res.status(500).json({
      success: false,
      message: "Failed to upload knowledge document.",
    });
  }
};

// Get All Knowledge Documents
export const getAllKnowledge = async (req, res) => {
  try {
    const documents = await KnowledgeBase.find({})
      .populate("uploadedBy", "name email")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      total: documents.length,
      documents,
    });
  } catch (error) {
    console.error("Get Knowledge Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch knowledge documents.",
    });
  }
};

// Delete Knowledge Document
export const deleteKnowledge = async (req, res) => {
  try {
    const document = await KnowledgeBase.findById(req.params.id);

    if (!document) {
      return res.status(404).json({
        success: false,
        message: "Knowledge document not found.",
      });
    }

    // Step 1: Delete related RAG chunks
    await KnowledgeChunk.deleteMany({
      knowledgeBase: document._id,
    });

    // Step 2: Delete uploaded PDF safely
    const uploadRoot = path.resolve("uploads/knowledge-base");
    const filePath = path.resolve(document.filePath);

    if (
      filePath.startsWith(uploadRoot + path.sep) &&
      filePath.toLowerCase().endsWith(".pdf")
    ) {
      try {
        await fs.unlink(filePath);
      } catch (fileError) {
        if (fileError.code !== "ENOENT") {
          throw fileError;
        }
      }
    }

    // Step 3: Delete knowledge document
    await KnowledgeBase.findByIdAndDelete(document._id);

    return res.status(200).json({
      success: true,
      message: "Knowledge document and related chunks deleted successfully.",
    });
  } catch (error) {
    console.error("Delete Knowledge Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to delete knowledge document.",
    });
  }
};
