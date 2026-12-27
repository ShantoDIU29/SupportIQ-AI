import KnowledgeBase from "../models/KnowledgeBase.js";
import fs from "fs/promises";
import path from "path";
// @desc    Upload PDF to knowledge base
// @route   POST /api/knowledge/upload
// @access  Admin only

export const uploadKnowledge = async (req, res) => {
  try {
    // Check uploaded file
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Please upload a PDF file.",
      });
    }
import KnowledgeBase from "../models/KnowledgeBase.js";


export const uploadKnowledge = async (req, res) => {
 
};

export const getAllKnowledge = async (req, res) => {
  
};
import fs from "fs/promises";
import path from "path";

// @desc    Delete knowledge document
// @route   DELETE /api/knowledge/:id
// @access  Admin only

export const deleteKnowledge = async (req, res) => {
  try {
    const document = await KnowledgeBase.findById(req.params.id);

    if (!document) {
      return res.status(404).json({
        success: false,
        message: "Knowledge document not found.",
      });
    }

    // Delete PDF file from local storage
    try {
      const uploadRoot = path.resolve("uploads/knowledge-base");
      const filePath = path.resolve(document.filePath);

      if (
        filePath.startsWith(uploadRoot + path.sep) &&
        filePath.endsWith(".pdf")
      ) {
        await fs.unlink(filePath);
      }
    } catch (fileError) {
      if (fileError.code !== "ENOENT") {
        throw fileError;
      }
    }

    // Delete document from MongoDB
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
    const { title, description } = req.body;

    // Validate title
    if (!title || !title.trim()) {
      return res.status(400).json({
        success: false,
        message: "Please provide a document title.",
      });
    }

    // Save document information in MongoDB
    const knowledge = await KnowledgeBase.create({
      title: title.trim(),
      description: description || "",
      fileName: req.file.originalname,
      filePath: req.file.path,
      fileType: req.file.mimetype,
      fileSize: req.file.size,
      uploadedBy: req.user._id,
      status: "processing",
    });

    return res.status(201).json({
      success: true,
      message: "PDF uploaded successfully.",
      knowledge,
    });
  } catch (error) {
    console.error("Knowledge Upload Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to upload PDF.",
    });
  }
};