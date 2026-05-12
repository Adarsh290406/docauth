import React, { useState } from 'react';
import { ethers } from 'ethers';
import { useWeb3 } from '../context/Web3Context';
import { computeFileHash, truncateHash } from '../utils/hash';
import { generateVerificationQR } from '../utils/qrcode';
import { generateCertificate } from '../utils/certificate';
import { RiUploadCloud2Line, RiFileTextLine, RiCloseLine, RiSpam2Line, RiFileShieldLine, RiShieldCheckLine } from 'react-icons/ri';
import toast from 'react-hot-toast';
import { CONTRACT_ADDRESS } from '../utils/constants';


const RegisterDoc = () => {
  const { contract, account, isCorrectNetwork } = useWeb3();
  const [file, setFile] = useState(null);
  const [docHash, setDocHash] = useState('');
  const [registering, setRegistering] = useState(false);
  const [registrationSuccess, setRegistrationSuccess] = useState(false);

  const handleFileChange = async (e) => {
    const selectedFile = e.target.files[0];
    if (!selectedFile) return;

    setFile(selectedFile);
    try {
      const hash = await computeFileHash(selectedFile);
      setDocHash(hash);
      setRegistrationSuccess(false);
    } catch (err) {
      toast.error("Error hashing file");
    }
  };

  const reset = () => {
    setFile(null);
    setDocHash('');
    setRegistrationSuccess(false);
  };

  const handleRegister = async () => {
    if (!account) {
      toast.error("Please connect your MetaMask wallet first");
      return;
    }
    if (!isCorrectNetwork) {
      toast.error("Please switch MetaMask to Sepolia Testnet");
      return;
    }
    if (!contract) {
      toast.error("Contract not deployed — update CONTRACT_ADDRESS in constants.js");
      return;
    }
    if (CONTRACT_ADDRESS === "0x0000000000000000000000000000000000000000") {
      toast.error("⚠️ Placeholder address detected — deploy the contract first!");
      return;
    }

    setRegistering(true);
    const loadingToast = toast.loading("Confirming transaction...");

    try {
      // SHA-256 from crypto-js is a 64-char hex string.
      // Contract expects bytes32, so we must zero-pad it to 32 bytes.
      const bytes32Hash = ethers.zeroPadValue(docHash, 32);

      const tx = await contract.registerDocument(
        bytes32Hash,
        file.name,
        file.type,
        file.size
      );
      
      toast.loading("Registration in progress...", { id: loadingToast });
      await tx.wait();
      
      toast.success("Document registered successfully!", { id: loadingToast });
      setRegistrationSuccess(true);
    } catch (err) {
      console.error('Registration error:', err);
      const msg = err?.reason || err?.data?.message || err?.shortMessage || err?.message || 'Registration failed';
      toast.error(msg, { id: loadingToast });
    } finally {
      setRegistering(false);
    }
  };

  const handleDownloadCert = async () => {
    try {
      const qrDataUrl = await generateVerificationQR(docHash);
      await generateCertificate({
        fileName: file.name,
        docHash: docHash,
        owner: account,
        timestamp: Math.floor(Date.now() / 1000),
        qrDataUrl
      });
      toast.success("Certificate downloaded!");
    } catch (err) {
      toast.error("Generation failed");
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold text-white mb-2">Register Document</h2>
        <p className="text-slate-400">Secure your document on the blockchain in seconds.</p>
      </div>

      <div className="glass-card p-10">
        {!file ? (
          <div className="group relative border-2 border-dashed border-white/10 rounded-2xl hover:border-indigo-500/50 transition-colors p-20 text-center">
            <input
              type="file"
              onChange={handleFileChange}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            />
            <RiUploadCloud2Line className="mx-auto text-6xl text-slate-600 group-hover:text-indigo-400 transition-colors mb-4" />
            <p className="text-lg text-slate-400 font-medium">Click or drag a file to upload</p>
            <p className="text-sm text-slate-500 mt-2">Any file type up to 50MB</p>
          </div>
        ) : (
          <div className="space-y-8">
            <div className="flex items-start justify-between bg-slate-800/50 p-6 rounded-2xl border border-white/5">
              <div className="flex gap-4">
                <div className="p-4 bg-indigo-500/10 rounded-xl">
                  <RiFileTextLine className="text-3xl text-indigo-400" />
                </div>
                <div>
                  <h4 className="text-white font-medium">{file.name}</h4>
                  <p className="text-sm text-slate-400">{(file.size / 1024).toFixed(2)} KB</p>
                </div>
              </div>
              <button onClick={reset} className="p-2 hover:bg-white/10 rounded-full transition-colors">
                <RiCloseLine className="text-2xl text-slate-400" />
              </button>
            </div>

            <div className="bg-slate-950 p-6 rounded-2xl border border-white/5 font-mono">
              <span className="text-xs text-slate-500 uppercase tracking-widest block mb-2">SHA-256 Hash Proof</span>
              <p className="text-indigo-300 break-all">{docHash}</p>
            </div>

            <div className="flex flex-col gap-4">
              {!registrationSuccess ? (
                <button
                  onClick={handleRegister}
                  disabled={registering}
                  className="btn-gradient w-full flex items-center justify-center gap-2"
                >
                  {registering ? (
                    <span className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></span>
                  ) : (
                    <RiFileShieldLine className="text-xl" />
                  )}
                  {registering ? 'Confirming...' : 'Register Securely'}
                </button>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <button
                    onClick={handleDownloadCert}
                    className="flex items-center justify-center gap-2 p-4 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 rounded-xl hover:bg-emerald-500/20 transition-all font-medium"
                  >
                    <RiShieldCheckLine className="text-xl" />
                    Download Certificate
                  </button>
                  <button
                    onClick={reset}
                    className="flex items-center justify-center gap-2 p-4 bg-white/5 border border-white/10 text-white rounded-xl hover:bg-white/10 transition-all font-medium"
                  >
                    Register Another
                  </button>
                </div>
              )}
            </div>
            
            {!registrationSuccess && (
              <div className="flex items-center gap-2 p-4 bg-amber-500/5 border border-amber-500/10 rounded-xl">
                <RiSpam2Line className="text-amber-500 text-xl flex-shrink-0" />
                <p className="text-xs text-slate-400">
                  By clicking Register, you are submitting the cryptographic hash of this file to the Ethereum Sepolia network. Gas fees apply but the file itself stays on your device.
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default RegisterDoc;
