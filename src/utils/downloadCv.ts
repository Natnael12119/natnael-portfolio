import { CV_PDF_BASE64 } from '../data/cvFallback';

/**
 * Verify that raw bytes begin with the PDF magic header (%PDF-).
 */
export function hasPdfHeader(bytes: Uint8Array): boolean {
  return (
    bytes.length >= 5 &&
    bytes[0] === 0x25 && // %
    bytes[1] === 0x50 && // P
    bytes[2] === 0x44 && // D
    bytes[3] === 0x46 && // F
    bytes[4] === 0x2d    // -
  );
}

/**
 * Decode a base64-encoded PDF payload into a raw Uint8Array.
 */
export function decodeBase64ToBytes(base64: string): Uint8Array {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

/**
 * Reliably download the CV as a valid binary PDF.
 * Tries fetching the hosted static file first and verifies its %PDF- header;
 * falls back to the bundled base64 PDF if the hosting proxy intercepts the URL
 * or serves an HTML fallback page (which causes "Failed to load PDF document").
 */
export async function downloadCvFile(url: string, filename: string): Promise<void> {
  let pdfBytes: Uint8Array | null = null;

  try {
    const response = await fetch(url, { cache: 'no-store' });
    if (response.ok) {
      const buffer = await response.arrayBuffer();
      const candidate = new Uint8Array(buffer);
      if (hasPdfHeader(candidate)) {
        pdfBytes = candidate;
      }
    }
  } catch {
    // Fall back to bundled verified bytes below.
  }

  if (!pdfBytes) {
    pdfBytes = decodeBase64ToBytes(CV_PDF_BASE64);
  }

  const safeCopy = new Uint8Array(pdfBytes.byteLength);
  safeCopy.set(pdfBytes);
  const blob = new Blob([safeCopy.buffer], { type: 'application/pdf' });
  const blobUrl = URL.createObjectURL(blob);

  const link = document.createElement('a');
  link.href = blobUrl;
  link.download = filename;
  link.rel = 'noopener';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  // Give Chrome plenty of time to finish reading the Blob before revoking.
  window.setTimeout(() => {
    URL.revokeObjectURL(blobUrl);
  }, 5000);
}
