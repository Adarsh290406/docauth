import CryptoJS from 'crypto-js';

/**
 * Hashes PAN + password combination using SHA-256.
 * Returns a 0x-prefixed 64-char hex string (fits bytes32).
 * PAN is uppercased and trimmed before hashing.
 * @param {string} pan - The PAN card number.
 * @param {string} password - User-chosen password.
 * @returns {string} - 0x + 64-char hex string.
 */
export const hashPAN = (pan, password) => {
  const normalized = pan.trim().toUpperCase() + ':' + password;
  const hash = CryptoJS.SHA256(normalized).toString();
  return '0x' + hash;
};

/**
 * Computes SHA-256 hash of a file's content.
 * @param {File} file - The file object to hash.
 * @returns {Promise<string>} - The hex string of the hash with 0x prefix.
 */
export const computeFileHash = (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    
    reader.onload = (event) => {
      const arrayBuffer = event.target.result;
      const wordArray = CryptoJS.lib.WordArray.create(arrayBuffer);
      const hash = CryptoJS.SHA256(wordArray).toString();
      resolve('0x' + hash); 
    };
    
    reader.onerror = (error) => {
      reject(error);
    };
    
    reader.readAsArrayBuffer(file);
  });
};

/**
 * Computes hashes for a batch of files.
 * @param {File[]} files 
 * @returns {Promise<string[]>}
 */
export const computeBatchHashes = async (files) => {
  const hashes = [];
  for (const file of files) {
    const hash = await computeFileHash(file);
    hashes.push(hash);
  }
  return hashes;
};

/**
 * Formats a hash for display.
 */
export const truncateHash = (hash, start = 6, end = 4) => {
  if (!hash) return '';
  return `${hash.slice(0, start)}...${hash.slice(-end)}`;
};
