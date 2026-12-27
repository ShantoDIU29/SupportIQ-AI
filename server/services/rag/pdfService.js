import fs from "fs/promises";
import { PDFParse } from "pdf-parse";

const extractPDFText = async (filePath) => {
  let parser;

  try {
    // Read PDF file
    const fileBuffer = await fs.readFile(filePath);

    // Initialize PDF parser
    parser = new PDFParse({
      data: fileBuffer,
    });

    // Extract PDF text
    const result = await parser.getText();

    return {
      success: true,
      text: result.text,
      totalPages: result.total,
    };
  } catch (error) {
    console.error("PDF Extraction Error:", error.message);

    return {
      success: false,
      text: "",
      totalPages: 0,
      error: error.message,
    };
  } finally {
    if (parser) {
      await parser.destroy();
    }
  }
};

export default extractPDFText;