const chunkText = (text, chunkSize = 500, overlap = 100) => {
  if (!text || typeof text !== "string") {
    return [];
  }

  const cleanText = text
    .replace(/\s+/g, " ")
    .trim();

  const chunks = [];
  let start = 0;

  while (start < cleanText.length) {
    const end = Math.min(start + chunkSize, cleanText.length);

    const chunk = cleanText.slice(start, end).trim();

    if (chunk) {
      chunks.push(chunk);
    }

    if (end === cleanText.length) {
      break;
    }

    start += chunkSize - overlap;
  }

  return chunks;
};

export default chunkText;