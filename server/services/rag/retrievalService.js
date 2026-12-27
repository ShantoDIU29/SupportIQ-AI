
import KnowledgeChunk from "../../models/KnowledgeChunk.js";
import generateEmbedding from "../ai/embeddingService.js";

// Calculate Cosine Similarity
const cosineSimilarity = (vectorA, vectorB) => {
  if (
    !Array.isArray(vectorA) ||
    !Array.isArray(vectorB) ||
    vectorA.length !== vectorB.length ||
    vectorA.length === 0
  ) {
    return 0;
  }

  let dotProduct = 0;
  let magnitudeA = 0;
  let magnitudeB = 0;

  for (let i = 0; i < vectorA.length; i++) {
    dotProduct += vectorA[i] * vectorB[i];
    magnitudeA += vectorA[i] ** 2;
    magnitudeB += vectorB[i] ** 2;
  }

  if (magnitudeA === 0 || magnitudeB === 0) {
    return 0;
  }

  return (
    dotProduct /
    (Math.sqrt(magnitudeA) * Math.sqrt(magnitudeB))
  );
};

// Retrieve Relevant Knowledge
const retrieveRelevantChunks = async (
  question,
  knowledgeBaseId,
  topK = 3
) => {
  try {
    if (!question || !question.trim()) {
      throw new Error("Question is required.");
    }

    // Step 1: Generate question embedding
    const questionEmbedding = await generateEmbedding(question);

    // Step 2: Fetch knowledge chunks
    const chunks = await KnowledgeChunk.find({
      knowledgeBase: knowledgeBaseId,
    }).lean();

    if (chunks.length === 0) {
      return [];
    }

    // Step 3: Calculate similarity
    const rankedChunks = chunks.map((chunk) => ({
      ...chunk,
      similarity: cosineSimilarity(
        questionEmbedding,
        chunk.embedding
      ),
    }));

    // Step 4: Sort by relevance
    rankedChunks.sort(
      (a, b) => b.similarity - a.similarity
    );

    // Step 5: Return top relevant chunks
    return rankedChunks.slice(0, topK);
  } catch (error) {
    console.error("Retrieval Error:", error.message);
    throw error;
  }
};

export default retrieveRelevantChunks;
