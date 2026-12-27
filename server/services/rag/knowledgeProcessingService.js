import KnowledgeBase from "../../models/KnowledgeBase.js";
import KnowledgeChunk from "../../models/KnowledgeChunk.js";

import extractPDFText from "./pdfService.js";
import chunkText from "./chunkService.js";
import generateEmbedding from "../ai/embeddingService.js";

import fs from "fs/promises";

const processKnowledgeBase = async (knowledgeId) => {
  try {
    const knowledge = await KnowledgeBase.findById(knowledgeId);

    if (!knowledge) {
      throw new Error("Knowledge Base document not found.");
    }

    console.log("Processing:", knowledge.title);

    // Step 1: Extract PDF Text
    const result = await extractPDFText(knowledge.filePath);

    if (!result.success || !result.text.trim()) {
      throw new Error("PDF text extraction failed.");
    }

    // Step 2: Create Text Chunks
    const chunks = chunkText(result.text, 500, 100);

    console.log("Total Chunks:", chunks.length);

    if (chunks.length === 0) {
      throw new Error("No text chunks generated.");
    }

    // Step 3: Remove old chunks before reprocessing
    await KnowledgeChunk.deleteMany({
      knowledgeBase: knowledge._id,
    });

    // Step 4: Generate Embeddings and Save
    const chunkDocuments = [];

    for (let i = 0; i < chunks.length; i++) {
      console.log(`Generating embedding ${i + 1}/${chunks.length}`);

      const embedding = await generateEmbedding(chunks[i]);

      chunkDocuments.push({
        knowledgeBase: knowledge._id,
        uploadedBy: knowledge.uploadedBy,
        chunkIndex: i,
        text: chunks[i],
        embedding,
      });
    }

    await KnowledgeChunk.insertMany(chunkDocuments);

    // Step 5: Update Knowledge Base Status
    knowledge.status = "completed";
    await knowledge.save();

    return {
      success: true,
      totalChunks: chunks.length,
      message: "Knowledge Base processed successfully.",
    };
  } catch (error) {
    console.error("Knowledge Processing Error:", error.message);

    await KnowledgeBase.findByIdAndUpdate(knowledgeId, {
      status: "failed",
    });

    return {
      success: false,
      message: error.message,
    };
  }
};

export default processKnowledgeBase;