import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { ethers } from 'ethers';
import { useWeb3 } from '../context/Web3Context';
import { useVault } from '../context/VaultContext';
import { computeFileHash, truncateHash } from '../utils/hash';
import {
  RiFolderShield2Line, RiUploadCloud2Line, RiFileTextLine,
  RiEyeLine, RiEyeOffLine, RiGlobalLine, RiLockLine,
  RiArrowRightLine, RiCloseLine, RiAddLine
} from 'react-icons/ri';
import toast from 'react-hot-toast';

const MyVault = () => {
  const { account, isCorrectNetwork } = useWeb3();
  const { vaultContract, hasVault, vaultLoading } = useVault();
  const navigate = useNavigate();

  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showUpload, setShowUpload] = useState(false);

  // Upload state
  const [file, setFile] = useState(null);
  const [docHash, setDocHash] = useState('');
  const [isPublic, setIsPublic] = useState(true);
  const [uploading, setUploading] = useState(false);

  const fetchDocuments = useCallback(async () => {
    if (!vaultContract || !hasVault) return;
    try {
      const docs = await vaultContract.getMyDocuments();
      const formatted = docs.map((doc, index) => ({
        index,
        docHash: doc.docHash,
        docName: doc.docName,
        docType: doc.docType,
        isPublic: doc.isPublic,
        timestamp: Number(doc.timestamp),
      }));
      // Show newest first
      setDocuments([...formatted].reverse());
    } catch (err) {
      console.error(err);
      toast.error("Failed to load vault documents");
    } finally {
      setLoading(false);
    }
  }, [vaultContract, hasVault]);

  useEffect(() => {
    fetchDocuments();
  }, [fetchDocuments]);

  const handleFileChange = async (e) => {
    const selectedFile = e.target.files[0];
    if (!selectedFile) return;
    setFile(selectedFile);
    try {
      const hash = await computeFileHash(selectedFile);
      setDocHash(hash);
    } catch (err) {
      toast.error("Error hashing file");
    }
  };

  const handleUpload = async () => {
    if (!file || !docHash) return;
    if (!isCorrectNetwork) return toast.error("Switch to Sepolia Testnet");

    setUploading(true);
    const loadingToast = toast.loading("Adding document to vault...");

    try {
      const bytes32Hash = ethers.zeroPadValue(docHash, 32);
      const tx = await vaultContract.addDocument(
        bytes32Hash,
        file.name,
        file.type || 'document',
        isPublic
      );
      toast.loading("Confirming on blockchain...", { id: loadingToast });
      await tx.wait();

      toast.success("Document added to vault!", { id: loadingToast });
      setFile(null);
      setDocHash('');
      setShowUpload(false);
      await fetchDocuments();
    } catch (err) {
      console.error(err);
      const msg = err?.reason || err?.shortMessage || err?.message || 'Upload failed';
      toast.error(msg, { id: loadingToast });
    } finally {
      setUploading(false);
    }
  };

  const toggleVisibility = async (displayIndex, currentVisibility) => {
    const loadingToast = toast.loading("Updating visibility...");
    try {
      // Find the correct original index in the contract's array
      // documents is reverse of contract docs
      const docToToggle = documents[displayIndex];
      const tx = await vaultContract.setVisibility(docToToggle.index, !currentVisibility);
      await tx.wait();
      toast.success(
        !currentVisibility ? "Document is now public" : "Document is now private",
        { id: loadingToast }
      );
      await fetchDocuments();
    } catch (err) {
      console.error(err);
      toast.error("Failed to update visibility", { id: loadingToast });
    }
  };

  if (!account) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-32 text-center">
        <RiFolderShield2Line className="mx-auto text-6xl text-slate-700 mb-6" />
        <h2 className="text-2xl font-bold text-white mb-2">Connect Your Wallet</h2>
        <p className="text-slate-400">Please connect MetaMask to access your vault.</p>
      </div>
    );
  }

  if (!vaultLoading && !hasVault) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-32 text-center">
        <RiFolderShield2Line className="mx-auto text-6xl text-slate-700 mb-6" />
        <h2 className="text-2xl font-bold text-white mb-2">No Vault Found</h2>
        <p className="text-slate-400 mb-8">Create your identity vault first to start storing documents.</p>
        <button onClick={() => navigate('/create-vault')} className="btn-gradient">
          Create Vault <RiArrowRightLine className="inline ml-2" />
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-12 gap-4">
        <div>
          <h2 className="text-3xl font-bold text-white mb-1">My Document Vault</h2>
          <p className="text-slate-400">Your personal decentralized DigiLocker.</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="bg-indigo-500/10 border border-indigo-500/20 rounded-2xl px-6 py-4 flex flex-col items-end">
            <span className="text-xs text-indigo-400 font-bold uppercase tracking-widest">Vault Docs</span>
            <span className="text-2xl font-bold text-white">{documents.length}</span>
          </div>
          <button
            onClick={() => setShowUpload(!showUpload)}
            className="btn-gradient flex items-center gap-2"
          >
            {showUpload ? <RiCloseLine /> : <RiAddLine />} {showUpload ? 'Cancel' : 'Add Document'}
          </button>
        </div>
      </div>

      {/* Upload Panel */}
      {showUpload && (
        <div className="glass-card p-8 mb-8 animate-in fade-in slide-in-from-top-4 duration-300">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold text-white">Upload to Vault</h3>
          </div>

          {!file ? (
            <div className="relative border-2 border-dashed border-white/10 rounded-2xl hover:border-indigo-500/50 transition-colors p-16 text-center group">
              <input type="file" onChange={handleFileChange}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" />
              <RiUploadCloud2Line className="mx-auto text-5xl text-slate-600 group-hover:text-indigo-400 transition-colors mb-4" />
              <p className="text-slate-400">Click or drag a file to add to your vault</p>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="flex items-center justify-between bg-slate-800/50 p-4 rounded-xl border border-white/5">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-indigo-500/10 rounded-lg">
                    <RiFileTextLine className="text-2xl text-indigo-400" />
                  </div>
                  <div>
                    <p className="text-white font-medium">{file.name}</p>
                    <p className="text-xs text-slate-500">{(file.size / 1024).toFixed(1)} KB</p>
                  </div>
                </div>
                <button onClick={() => { setFile(null); setDocHash(''); }}
                  className="p-2 hover:bg-white/10 rounded-full">
                  <RiCloseLine className="text-slate-400" />
                </button>
              </div>

              <div className="bg-slate-950 p-4 rounded-xl border border-white/5 font-mono">
                <span className="text-xs text-slate-500 uppercase tracking-widest block mb-1">SHA-256 Hash</span>
                <p className="text-indigo-300 text-sm break-all">{docHash}</p>
              </div>

              {/* Visibility Toggle */}
              <div className="flex items-center justify-between p-4 bg-slate-800/30 rounded-xl border border-white/5">
                <div className="flex items-center gap-3">
                  {isPublic ? (
                    <RiGlobalLine className="text-xl text-emerald-400" />
                  ) : (
                    <RiLockLine className="text-xl text-amber-400" />
                  )}
                  <div>
                    <p className="text-white font-medium">{isPublic ? 'Public' : 'Private'}</p>
                    <p className="text-xs text-slate-500">
                      {isPublic ? 'Visible when someone scans your QR' : 'Hidden from QR profile viewers'}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setIsPublic(!isPublic)}
                  className={`relative w-14 h-7 rounded-full transition-colors ${
                    isPublic ? 'bg-emerald-500/30' : 'bg-slate-700'
                  }`}
                >
                  <div className={`absolute top-0.5 w-6 h-6 rounded-full bg-white shadow-md transition-transform ${
                    isPublic ? 'translate-x-7' : 'translate-x-0.5'
                  }`} />
                </button>
              </div>

              <button
                onClick={handleUpload}
                disabled={uploading}
                className="btn-gradient w-full flex items-center justify-center gap-2"
              >
                {uploading ? (
                  <span className="animate-spin rounded-full h-5 w-5 border-b-2 border-white" />
                ) : (
                  <RiUploadCloud2Line className="text-xl" />
                )}
                {uploading ? 'Adding to Vault...' : 'Add to Vault'}
              </button>
            </div>
          )}
        </div>
      )}

      {/* Documents List */}
      {loading ? (
        <div className="flex justify-center py-20">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-500" />
        </div>
      ) : documents.length === 0 ? (
        <div className="glass-card p-20 text-center">
          <RiFolderShield2Line className="mx-auto text-6xl text-slate-700 mb-4" />
          <h3 className="text-xl font-bold text-white mb-2">Your Vault is Empty</h3>
          <p className="text-slate-400">Add your first document to start building your decentralized identity.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {documents.map((doc, displayIndex) => (
            <div key={displayIndex}
              className="glass-card p-6 flex flex-col md:flex-row items-center justify-between gap-4 hover:translate-x-1 transition-all">
              <div className="flex items-center gap-5">
                <div className="p-4 bg-white/5 rounded-2xl">
                  <RiFileTextLine className="text-2xl text-indigo-400" />
                </div>
                <div className="min-w-0 flex-1">
                  <h4 className="text-lg font-semibold text-white truncate max-w-[200px] md:max-w-md">
                    {doc.docName}
                  </h4>
                  <div className="flex items-center gap-3 mt-1">
                    <span className="text-xs font-mono text-slate-500">{truncateHash(doc.docHash, 8, 6)}</span>
                    <span className="text-xs text-slate-500">•</span>
                    <span className="text-xs text-slate-500">{new Date(doc.timestamp * 1000).toLocaleDateString()}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3 w-full md:w-auto mt-4 md:mt-0">
                {/* Visibility Badge */}
                <span className={`px-3 py-1 rounded-full text-xs font-bold border ${
                  doc.isPublic
                    ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                    : 'bg-amber-500/10 text-amber-400 border-amber-500/20'
                }`}>
                  {doc.isPublic ? '🌐 Public' : '🔒 Private'}
                </span>

                {/* Toggle Button */}
                <button
                  onClick={() => toggleVisibility(displayIndex, doc.isPublic)}
                  className="flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl transition-all text-sm text-slate-300"
                  title={doc.isPublic ? 'Make Private' : 'Make Public'}
                >
                  {doc.isPublic ? <RiEyeOffLine /> : <RiEyeLine />}
                  <span className="hidden sm:inline">{doc.isPublic ? 'Hide' : 'Show'}</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyVault;
