import * as pdfjsLib from 'pdfjs-dist';
import mammoth from 'mammoth';

// Configure PDF.js worker via Vite-compatible module URL
pdfjsLib.GlobalWorkerOptions.workerSrc = new URL(
  'pdfjs-dist/build/pdf.worker.min.mjs',
  import.meta.url,
).toString();

export interface ParsedDocument {
  text: string;
  fileName: string;
  fileType: string;
  fileSize: number;
  extractionWarning?: string;
}

export async function parseUploadedContract(file: File): Promise<ParsedDocument> {
  const lower = file.name.toLowerCase();
  const baseMeta = {
    fileName: file.name,
    fileType: file.type || lower.split('.').pop() || 'archivo',
    fileSize: file.size,
  };

  try {
    if (lower.endsWith('.txt') || lower.endsWith('.md') || lower.endsWith('.csv') || lower.endsWith('.json')) {
      const text = await file.text();
      return { ...baseMeta, text };
    }

    if (lower.endsWith('.pdf')) {
      const buffer = await file.arrayBuffer();
      const pdf = await pdfjsLib.getDocument({ data: buffer }).promise;
      const pages: string[] = [];
      const maxPages = Math.min(pdf.numPages, 25);
      for (let i = 1; i <= maxPages; i++) {
        const page = await pdf.getPage(i);
        const content = await page.getTextContent();
        const line = content.items
          .map((item) => ('str' in item ? item.str : ''))
          .join(' ');
        pages.push(line);
      }
      const text = pages.join('\n').trim();
      if (!text) {
        return {
          ...baseMeta,
          text: '',
          extractionWarning:
            'El PDF parece ser una imagen escaneada sin capa de texto. Puede pegar un extracto del texto abajo para clasificarlo automáticamente.',
        };
      }
      return { ...baseMeta, text };
    }

    if (lower.endsWith('.docx')) {
      const buffer = await file.arrayBuffer();
      const result = await mammoth.extractRawText({ arrayBuffer: buffer });
      const text = result.value.trim();
      return {
        ...baseMeta,
        text,
        extractionWarning: text
          ? undefined
          : 'No se encontró texto legible dentro del documento DOCX.',
      };
    }

    // Fallback: try reading as plain text
    const fallbackText = await file.text();
    return {
      ...baseMeta,
      text: fallbackText.slice(0, 20000),
      extractionWarning:
        'Formato no estándar: se intentó lectura de texto plano. Revise el contenido extraído antes de guardar.',
    };
  } catch (err) {
    return {
      ...baseMeta,
      text: '',
      extractionWarning: `No se pudo leer automáticamente (${err instanceof Error ? err.message : 'error de formato'}). Pegue el texto del contrato o clasifíquelo manualmente.`,
    };
  }
}
