import QRCode from 'qrcode';

/**
 * Generates a Data URL for a QR code representing a verification link.
 * @param {string} hash - The document hash.
 * @returns {Promise<string>}
 */
export const generateVerificationQR = async (hash) => {
  const currentUrl = window.location.origin;
  const verificationLink = `${currentUrl}/verify?hash=${hash}`;
  
  try {
    const dataUrl = await QRCode.toDataURL(verificationLink, {
      width: 400,
      margin: 2,
      color: {
        dark: '#000000',
        light: '#ffffff',
      },
    });
    return dataUrl;
  } catch (err) {
    console.error('QR Generation Error:', err);
    throw err;
  }
};

/**
 * Downloads the QR code as an image.
 */
export const downloadQR = (dataUrl, fileName) => {
  const link = document.createElement('a');
  link.href = dataUrl;
  link.download = `QR-${fileName}.png`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};
