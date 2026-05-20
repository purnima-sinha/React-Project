import React from 'react';
import { PDFDocument, StandardFonts, rgb } from 'pdf-lib';
import JSZip from 'jszip';

export default function DummyFileDownloader() {
  // Generate and download PDF file
  async function downloadPdf() {
    const pdfDoc = await PDFDocument.create();
    const page = pdfDoc.addPage([600, 400]);
    const helveticaFont = await pdfDoc.embedFont(StandardFonts.Helvetica);
    const { width, height } = page.getSize();
    const fontSize = 24;

    page.drawText('Hello from pdf-lib! testing ', {
      x: 50,
      y: height - 4 * fontSize,
      size: fontSize,
      font: helveticaFont,
      color: rgb(0, 0.53, 0.71),
    });

    const pdfBytes = await pdfDoc.save();
    const blob = new Blob([pdfBytes], { type: 'application/pdf' });

    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = 'dummy.pdf';
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(link.href);
  }

  // Generate and download ZIP file
  async function downloadZip() {
    const zip = new JSZip();
    zip.file('hello.txt', 'Hello from JSZip!');
    zip.file('readme.md', '# This is a dynamically generated ZIP');

    const content = await zip.generateAsync({ type: 'blob' });

    const link = document.createElement('a');
    link.href = URL.createObjectURL(content);
    link.download = 'dummy.zip';
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(link.href);
  }

  return (
    <div>
      <button onClick={downloadPdf}>Download Dummy PDF</button>
      <button onClick={downloadZip}>Download Dummy ZIP</button>
    </div>
  );
}
