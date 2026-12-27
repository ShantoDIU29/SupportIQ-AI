import mongoose from "mongoose";

const knowledgeChunkSchema = new mongoose.Schema(
  {
    knowledgeBase: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "KnowledgeBase",
      required: true,
    },

    uploadedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    chunkIndex: {
      type: Number,
      required: true,
    },

    text: {
      type: String,
      required: true,
    },

    embedding: {
      type: [Number],
      required: true,
      validate: {
        validator: (values) => values.length === 768,
        message: "Embedding must contain exactly 768 dimensions.",
      },
    },
  },
  { timestamps: true }
);

knowledgeChunkSchema.index(
  { knowledgeBase: 1, chunkIndex: 1 },
  { unique: true }
);

const KnowledgeChunk = mongoose.model(
  "KnowledgeChunk",
  knowledgeChunkSchema
);

export default KnowledgeChunk;