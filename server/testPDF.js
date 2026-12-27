import extractPDFText from "./services/rag/pdfService.js";

const testPDF = async () => {
  const result = await extractPDFText(
   "./uploads/knowledge-base/Company-FAQ.pdf"
  );

  console.log("Extraction Result:", result);
};

testPDF();