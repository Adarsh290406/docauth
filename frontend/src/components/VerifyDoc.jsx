import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useWeb3 } from '../context/Web3Context';
import { computeFileHash, truncateHash } from '../utils/hash';
import { generateVerificationQR, downloadQR } from '../utils/qrcode';
import { generateCertificate } from '../utils/certificate';
import { RiSearchLine, RiUpload2Line, RiKeyboardBoxLine, RiCheckboxCircleFill, RiCloseCircleFill, RiDownload2Line, RiQrCodeLine } from 'react-icons/ri';
import toast from 'react-hot-toast';

const VerifyDoc = () => {
  const { contract } = useWeb3();
  const [mode, setMode] = useState('upload'); // 'upload' or 'manual'
  const [inputHash, setInputHash] = useState('');
  const [result, setResult] = useState(null);
  const [verifying, setVerifying] = useState(false);
  const [searchParams] = useSearchParams();

  useEffect(() => {
    const hash = searchParams.get('hash');
    if (hash && contract) {
      setInputHash(hash);
      setMode('manual');
      performVerify(hash, 'QR Scan / Link');
    }
  }, [searchParams, contract]);

  const handleFileVerify = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setVerifying(true);
    setResult(null);
    try {
      const hash = await computeFileHash(file);
      await performVerify(hash, file.name);
    } catch (err) {
      toast.error("Verification failed");
    } finally {
      setVerifying(false);
    }
  };

  const handleManualVerify = async (e) => {
    e.preventDefault();
    if (!inputHash.startsWith('0x') || inputHash.length !== 66) {
      toast.error("Invalid hex hash format");
      return;
    }
    setVerifying(true);
    setResult(null);
    await performVerify(inputHash, 'Manual Input');
    setVerifying(false);
  };

  const performVerify = async (hash, name) => {
    if (!contract) {
      toast.error("Connect wallet to query blockchain");
      return;
    }

    try {
      const doc = await contract.verifyDocument(hash);
      setResult({
        exists: doc.exists,
        owner: doc.owner,
        timestamp: Number(doc.timestamp),
        fileName: doc.fileName || name,
        revoked: doc.revoked,
        hash: hash
      });
    } catch (err) {
      console.error(err);
      toast.error("Node error during verification");
    }
  };

  const handleDownload = async () => {
    const qrDataUrl = await generateVerificationQR(result.hash);
    await generateCertificate({
      ...result,
      docHash: result.hash,
      qrDataUrl
    });
  };

  const handleQR = async () => {
    const qrDataUrl = await generateVerificationQR(result.hash);
    downloadQR(qrDataUrl, result.fileName);
    toast.success("QR Code downloaded!");
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold text-white mb-2">Verify Authenticity</h2>
        <p className="text-slate-400">Check if a document exists on the blockchain and who owns it.</p>
      </div>

      <div className="flex justify-center gap-4 mb-10">
        <button
          onClick={() => {setMode('upload'); setResult(null);}}
          className={`flex items-center gap-2 px-6 py-2 rounded-full border transition-all ${
            mode === 'upload' ? 'bg-indigo-500/20 border-indigo-500 text-indigo-400' : 'border-white/10 text-slate-400'
          }`}
        >
          <RiUpload2Line /> File Upload
        </button>
        <button
          onClick={() => {setMode('manual'); setResult(null);}}
          className={`flex items-center gap-2 px-6 py-2 rounded-full border transition-all ${
            mode === 'manual' ? 'bg-indigo-500/20 border-indigo-500 text-indigo-400' : 'border-white/10 text-slate-400'
          }`}
        >
          <RiKeyboardBoxLine /> Hash Input
        </button>
      </div>

      <div className="glass-card p-10">
        {mode === 'upload' ? (
          <div className="relative border-2 border-dashed border-white/10 rounded-2xl p-16 text-center group hover:border-indigo-500/30 transition-all">
            <input type="file" onChange={handleFileVerify} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" />
            <RiSearchLine className="mx-auto text-5xl text-slate-600 mb-4 group-hover:text-indigo-400" />
            <p className="text-slate-400">{verifying ? 'Consulting blockchain nodes...' : 'Upload file to verify authenticity'}</p>
          </div>
        ) : (
          <form onSubmit={handleManualVerify} className="flex gap-4">
            <input
              type="text"
              value={inputHash}
              onChange={(e) => setInputHash(e.target.value)}
              placeholder="0x..."
              className="flex-1 bg-slate-950 border border-white/10 rounded-xl px-6 py-4 text-indigo-300 font-mono focus:outline-none focus:border-indigo-500/50"
            />
            <button type="submit" disabled={verifying} className="btn-gradient">
              Verify
            </button>
          </form>
        )}

        {result && (
          <div className="mt-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {result.exists && !result.revoked ? (
              <div className="p-8 rounded-2xl bg-emerald-500/5 border border-emerald-500/20">
                <div className="flex items-center gap-4 mb-6">
                  <RiCheckboxCircleFill className="text-5xl text-emerald-400" />
                  <div>
                    <h3 className="text-xl font-bold text-white">Authenticated Document</h3>
                    <p className="text-emerald-400/80 text-sm">This record is verified on the Ethereum network.</p>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8 border-y border-white/5 py-8">
                  <div>
                    <p className="text-xs text-slate-500 uppercase mb-1">Owner Address</p>
                    <p className="text-slate-300 font-mono text-sm">{truncateHash(result.owner, 12, 12)}</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 uppercase mb-1">Date Registered</p>
                    <p className="text-slate-300 font-medium">{new Date(result.timestamp * 1000).toLocaleString()}</p>
                  </div>
                  <div className="md:col-span-2">
                    <p className="text-xs text-slate-500 uppercase mb-1">Original Filename</p>
                    <p className="text-slate-300">{result.fileName}</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <button onClick={handleDownload} className="flex-1 flex items-center justify-center gap-2 py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl transition-all">
                    <RiDownload2Line /> PDF Certificate
                  </button>
                  <button onClick={handleQR} className="flex-1 flex items-center justify-center gap-2 py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl transition-all">
                    <RiQrCodeLine /> Download QR
                  </button>
                </div>
              </div>
            ) : (
              <div className="p-8 rounded-2xl bg-rose-500/5 border border-rose-500/20 text-center">
                <RiCloseCircleFill className="mx-auto text-6xl text-rose-500 mb-4" />
                <h3 className="text-xl font-bold text-white mb-2">Verification Failed</h3>
                <p className="text-slate-400 max-w-sm mx-auto">
                  {result.revoked 
                    ? "This document has been revoked by its original owner and is no longer valid."
                    : "This document hash could not be found on the blockchain. It may not have been registered yet."}
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default VerifyDoc;
