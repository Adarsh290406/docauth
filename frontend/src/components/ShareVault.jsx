import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useWeb3 } from '../context/Web3Context';
import { useVault } from '../context/VaultContext';
import { truncateHash } from '../utils/hash';
import QRCode from 'qrcode';
import {
  RiQrCodeLine, RiDownload2Line, RiFileCopy2Line,
  RiShareForwardLine, RiArrowRightLine, RiCheckLine
} from 'react-icons/ri';
import toast from 'react-hot-toast';

const ShareVault = () => {
  const { account } = useWeb3();
  const { hasVault, vaultLoading } = useVault();
  const navigate = useNavigate();

  const [qrDataUrl, setQrDataUrl] = useState('');
  const [copied, setCopied] = useState(false);

  const publicUrl = `${window.location.origin}/vault/public/${account}`;

  useEffect(() => {
    const generateQR = async () => {
      if (!account || !hasVault) return;
      try {
        const dataUrl = await QRCode.toDataURL(publicUrl, {
          width: 512,
          margin: 2,
          color: {
            dark: '#0f172a',
            light: '#ffffff',
          },
        });
        setQrDataUrl(dataUrl);
      } catch (err) {
        console.error('QR generation error:', err);
      }
    };
    generateQR();
  }, [account, hasVault, publicUrl]);

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = qrDataUrl;
    link.download = `DocAuth-Vault-QR-${account}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast.success("QR Code downloaded!");
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(publicUrl);
      setCopied(true);
      toast.success("Link copied to clipboard!");
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      toast.error("Failed to copy link");
    }
  };

  if (!account) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-32 text-center">
        <RiQrCodeLine className="mx-auto text-6xl text-slate-700 mb-6" />
        <h2 className="text-2xl font-bold text-white mb-2">Connect Your Wallet</h2>
        <p className="text-slate-400">Connect MetaMask to generate your wallet QR code.</p>
      </div>
    );
  }

  if (!vaultLoading && !hasVault) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-32 text-center">
        <RiQrCodeLine className="mx-auto text-6xl text-slate-700 mb-6" />
        <h2 className="text-2xl font-bold text-white mb-2">No Vault Found</h2>
        <p className="text-slate-400 mb-8">Create your identity vault first.</p>
        <button onClick={() => navigate('/create-vault')} className="btn-gradient">
          Create Vault <RiArrowRightLine className="inline ml-2" />
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold text-white mb-2">Share Your Vault</h2>
        <p className="text-slate-400">Anyone who scans this QR will see your public documents — verified on blockchain.</p>
      </div>

      <div className="glass-card p-10">
        <div className="flex flex-col items-center">
          {/* QR Code */}
          {qrDataUrl ? (
            <div className="relative group">
              <div className="p-6 bg-white rounded-3xl shadow-2xl shadow-indigo-500/10 transition-transform hover:scale-105 duration-300">
                <img src={qrDataUrl} alt="Vault QR Code" className="w-64 h-64" />
              </div>
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-indigo-500 to-cyan-500 opacity-0 group-hover:opacity-10 transition-opacity" />
            </div>
          ) : (
            <div className="w-64 h-64 bg-white/5 rounded-3xl flex items-center justify-center">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-500" />
            </div>
          )}

          {/* Wallet Info */}
          <div className="mt-8 text-center">
            <p className="text-sm text-slate-500 mb-1">Your Vault Wallet</p>
            <p className="text-indigo-300 font-mono text-sm">{truncateHash(account, 12, 10)}</p>
          </div>

          {/* Action Buttons */}
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4 w-full max-w-md">
            <button
              onClick={handleDownload}
              className="flex items-center justify-center gap-2 py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl transition-all text-white font-medium"
            >
              <RiDownload2Line /> Download QR
            </button>
            <button
              onClick={handleCopy}
              className="flex items-center justify-center gap-2 py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl transition-all text-white font-medium"
            >
              {copied ? <RiCheckLine className="text-emerald-400" /> : <RiFileCopy2Line />}
              {copied ? 'Copied!' : 'Copy Link'}
            </button>
          </div>

          {/* Public URL */}
          <div className="mt-6 w-full max-w-md p-4 bg-slate-950 rounded-xl border border-white/5">
            <p className="text-xs text-slate-500 uppercase tracking-widest mb-2 text-center">Public Vault URL</p>
            <p className="text-indigo-300 font-mono text-xs break-all text-center">{publicUrl}</p>
          </div>

          {/* Info */}
          <div className="mt-6 flex items-start gap-3 p-4 bg-indigo-500/5 border border-indigo-500/10 rounded-xl w-full max-w-md">
            <RiShareForwardLine className="text-indigo-400 text-lg flex-shrink-0 mt-0.5" />
            <p className="text-xs text-slate-400">
              Only documents you've marked as <strong className="text-emerald-400">Public</strong> will be visible.
              Private documents remain completely hidden. You can change visibility anytime from{' '}
              <button onClick={() => navigate('/vault')} className="text-indigo-400 underline">My Vault</button>.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShareVault;
