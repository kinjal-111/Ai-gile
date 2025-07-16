import plantumlEncoder from "plantuml-encoder";
import * as XLSX from "xlsx";

export const readExcelFile = (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const data = new Uint8Array(e.target.result);
      const workbook = XLSX.read(data, { type: "array" });

      // Convert each sheet to JSON and concatenate all sheets into one JSON object
      const sheetsData = workbook.SheetNames.map((sheetName) => {
        const worksheet = workbook.Sheets[sheetName];
        return {
          sheetName,
          data: XLSX.utils.sheet_to_json(worksheet, { header: 1 }),
        };
      });

      // Convert the JSON to a text format for easier readability in GPT-4
      const formattedText = sheetsData
        .map(
          (sheet) =>
            `Sheet: ${sheet.sheetName}\n` +
            sheet.data.map((row) => row.join("\t")).join("\n")
        )
        .join("\n\n");
      debugger
      resolve(formattedText);
    };
    reader.onerror = (error) => reject(error);
    reader.readAsArrayBuffer(file);
  });
};

export const readTextFile = (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (event) => resolve(event.target.result);
    reader.onerror = (error) => reject(error);
    reader.readAsText(file);
  });
};

// PDF reading helper using pdfjs-dist
export const readPdfFile = async (file) => {
  // Dynamically import pdfjs-dist
  const pdfjsLib = await import('pdfjs-dist/build/pdf');
  if (pdfjsLib.GlobalWorkerOptions) {
    pdfjsLib.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.js`;
  }

  const arrayBuffer = await file.arrayBuffer();
  const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;

  let text = '';
  for (let i = 1; i <= pdf.numPages; i++) {
    const page = await pdf.getPage(i);
    const content = await page.getTextContent();
    text += content.items.map(item => item.str).join(' ') + '\n';
  }
  return text;
};

// DOCX reading helper using mammoth
export const readDocxFile = async (file) => {
  const mammoth = await import('mammoth');
  const arrayBuffer = await file.arrayBuffer();
  // Ignore images, extract only text
  const result = await mammoth.extractRawText({ arrayBuffer });
  return result.value.trim();
};

export const generateUmlUrl = (umlCode, setUmlUrl) => {
  const encoded = plantumlEncoder.encode(umlCode);
  console.log(encoded);
  const url = `https://www.plantuml.com/plantuml/svg/${encoded}`;
  if (setUmlUrl) {
    setUmlUrl(url);
  }
  return url;
};
