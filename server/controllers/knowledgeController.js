import KnowledgeBase from "../models/KnowledgeBase.js";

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