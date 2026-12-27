

import KnowledgeBase from "../models/KnowledgeBase.js";
import fs from "fs/promises";
import path from "path";

// Upload PDF
export const uploadKnowledge = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Please upload a PDF file.",
      });
    }

    const { title, description } = req.body;

    if (!title || !title.trim()) {
      return res.status(400).json({
        success: false,
        message: "Document title is required.",
      });
    }

    const document = await KnowledgeBase.create({
      title: title.trim(),
      description: description || "",
      fileName: req.file.originalname,
      filePath: req.file.path,
      fileType: req.file.mimetype,
      fileSize: req.file.size,
      uploadedBy: req.user._id,
      status: "processing",
    });

    res.status(201).json({
      success: true,
      message: "Knowledge document uploaded successfully.",
      document,
    });
  } catch (error) {
    console.error("Upload Knowledge Error:", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to upload knowledge document.",
    });
  }
};

// Get all knowledge documents
export const getAllKnowledge = async (req, res) => {
  try {
    const documents = await KnowledgeBase.find({})
      .populate("uploadedBy", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      total: documents.length,
      documents,
    });
  } catch (error) {
    console.error("Get Knowledge Error:", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to fetch knowledge documents.",
    });
  }
};

// Delete knowledge document
export const deleteKnowledge = async (req, res) => {
  try {
    const document = await KnowledgeBase.findById(req.params.id);

    if (!document) {
      return res.status(404).json({
        success: false,
        message: "Knowledge document not found.",
      });
    }

    const uploadRoot = path.resolve("uploads/knowledge-base");
    const filePath = path.resolve(document.filePath);

    if (
      filePath.startsWith(uploadRoot + path.sep) &&
      filePath.endsWith(".pdf")
    ) {
      try {
        await fs.unlink(filePath);
      } catch (fileError) {
        if (fileError.code !== "ENOENT") {
          throw fileError;
        }
      }
    }

    await KnowledgeBase.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: "Knowledge document deleted successfully.",
    });
  } catch (error) {
    console.error("Delete Knowledge Error:", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to delete knowledge document.",
    });
  }
};
