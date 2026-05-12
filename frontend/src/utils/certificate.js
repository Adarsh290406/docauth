import { jsPDF } from 'jspdf';
import { truncateHash } from './hash';

/**
 * Generates a PDF certificate of authenticity.
 */
export const generateCertificate = async ({
  fileName,
  docHash,
  owner,
  timestamp,
  qrDataUrl,
}) => {
  const doc = new jsPDF({
    orientation: 'p',
    unit: 'mm',
    format: 'a4',
  });

  const date = new Date(timestamp * 1000).toLocaleString();

  // Background Styles
  doc.setFillColor(15, 23, 42); // slate-900
  doc.rect(0, 0, 210, 297, 'F');

  // Border
  doc.setDrawColor(129, 140, 248); // indigo-400
  doc.setLineWidth(2);
  doc.rect(10, 10, 190, 277, 'D');

  // Header
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(26);
  doc.setFont('helvetica', 'bold');
  doc.text('CERTIFICATE OF AUTHENTICITY', 105, 40, { align: 'center' });
  
  doc.setFontSize(14);
  doc.setTextColor(148, 163, 184); // slate-400
  doc.text('Blockchain Document Verification System', 105, 50, { align: 'center' });

  // Divider
  doc.setDrawColor(129, 140, 248);
  doc.line(40, 60, 170, 60);

  // Content
  doc.setFontSize(14);
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'normal');
  
  const startX = 30;
  let currentY = 80;

  const addField = (label, value) => {
    doc.setTextColor(148, 163, 184);
    doc.text(`${label}:`, startX, currentY);
    doc.setTextColor(255, 255, 255);
    doc.text(value, startX + 40, currentY);
    currentY += 15;
  };

  addField('File Name', fileName);
  addField('Document Hash', truncateHash(docHash, 16, 16));
  addField('Owner Address', truncateHash(owner, 16, 16));
  addField('Date Registered', date);
  addField('Network', 'Ethereum Sepolia');
  
  // QR Code
  if (qrDataUrl) {
    doc.addImage(qrDataUrl, 'PNG', 75, currentY + 10, 60, 60);
    doc.setFontSize(10);
    doc.setTextColor(148, 163, 184);
    doc.text('Scan to Verify Authenticity On-Chain', 105, currentY + 75, { align: 'center' });
  }

  // Footer
  doc.setFontSize(12);
  doc.setTextColor(129, 140, 248);
  doc.text('Built for BGI Hackathon', 105, 270, { align: 'center' });

  // Download
  doc.save(`Certificate-${fileName}.pdf`);
};
