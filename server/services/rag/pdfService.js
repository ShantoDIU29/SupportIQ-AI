import fs from "fs/promises";
import pdf from "pdf-parse";

const extractPDFText = async (filePath) => {
  try {
    // Read PDF file
    const fileBuffer = await fs.readFile(filePath);

    // Extract text from PDF
    const pdfData = await pdf(fileBuffer);

    return {
      success: true,
      text: pdfData.text,
      totalPages: pdfData.numpages,
    };
  } catch (error) {
    console.error("PDF Extraction Error:", error.message);

    return {
      success: false,
      text: "",
      totalPages: 0,
      error: error.message,
    };
  }
};

export default extractPDFText;