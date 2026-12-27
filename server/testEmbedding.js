import extractPDFText from "./services/rag/pdfService.js";
import chunkText from "./services/rag/chunkService.js";
import generateEmbedding from "./services/ai/embeddingService.js";

const testEmbedding = async () => {
  try {
    const result = await extractPDFText(
      "./uploads/knowledge-base/Company-FAQ.pdf"
    );

    if (!result.success) {
      throw new Error("PDF extraction failed.");
    }

    const chunks = chunkText(result.text, 500, 100);

    console.log("Total Chunks:", chunks.length);
    console.log("\nGenerating embedding for first chunk...");

    const embedding = await generateEmbedding(chunks[0]);

    console.log("\nEmbedding Generated Successfully!");
    console.log("Vector Dimensions:", embedding.length);
    console.log("First 10 Values:", embedding.slice(0, 10));
  } catch (error) {
    console.error("Embedding Test Failed:", error.message);
  }
};

testEmbedding();