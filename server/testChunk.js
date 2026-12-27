import extractPDFText from "./services/rag/pdfService.js";
import chunkText from "./services/rag/chunkService.js";

const testChunk = async () => {
  const result = await extractPDFText(
    "./uploads/knowledge-base/Company-FAQ.pdf"
  );

  if (!result.success) {
    console.log("PDF extraction failed:", result.error);
    return;
  }

  const chunks = chunkText(result.text, 500, 100);

  console.log("Total Pages:", result.totalPages);
  console.log("Total Chunks:", chunks.length);

  console.log("\nFirst Chunk:");
  console.log(chunks[0]);

  console.log("\nSecond Chunk:");
  console.log(chunks[1]);
};

testChunk();