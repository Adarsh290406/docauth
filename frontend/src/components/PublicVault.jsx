import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { ethers } from 'ethers';
import { truncateHash } from '../utils/hash';
import vaultAbi from '../abi/IdentityVault.json';
import { VAULT_CONTRACT_ADDRESS, SEPOLIA_RPC, ETHERSCAN_URL } from '../utils/constants';
import {
  RiUserLine, RiFileTextLine, RiCheckboxCircleFill,
  RiTimeLine, RiExternalLinkLine, RiShieldCheckLine,
  RiEmotionSadLine
} from 'react-icons/ri';

const PublicVault = () => {
  const { address } = useParams();
  const [documents, setDocuments] = useState([]);
  const [vaultInfo, setVaultInfo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchPublicDocs = async () => {
      if (!address || !ethers.isAddress(address)) {
        setError('Invalid wallet address format');
        setLoading(false);
        return;
      }

      try {
        // Read-only provider — no wallet needed for viewers
        const provider = new ethers.JsonRpcProvider(SEPOLIA_RPC);
        const contract = new ethers.Contract(VAULT_CONTRACT_ADDRESS, vaultAbi, provider);

        // Fetch vault info
        const [exists, createdAt, docCount] = await contract.getVaultInfo(address);
        if (!exists) {
          setError('No identity vault found for this address');
          setLoading(false);
          return;
        }

        setVaultInfo({
          createdAt: Number(createdAt),
          totalDocs: Number(docCount),
        });

        // Fetch public documents
        const publicDocs = await contract.getPublicDocuments(address);
        const formatted = publicDocs.map((doc) => ({
          docHash: doc.docHash,
          docName: doc.docName,
          docType: doc.docType,
          timestamp: Number(doc.timestamp),
        }));

        // Show newest first
        setDocuments([...formatted].reverse());
      } catch (err) {
        console.error('Public vault fetch error:', err);
        setError('Blockchain node error. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    fetchPublicDocs();
  }, [address]);

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-32 text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-500 mx-auto mb-6" />
        <p className="text-slate-400">Consulting blockchain nodes...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-32 text-center">
        <RiEmotionSadLine className="mx-auto text-6xl text-slate-700 mb-6" />
        <h2 className="text-2xl font-bold text-white mb-2">Vault Not Found</h2>
        <p className="text-slate-400">{error}</p>
        <div className="mt-8">
          <a href="/" className="text-indigo-400 hover:text-indigo-300 transition-colors">← Back to Home</a>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
      {/* Profile Header */}
      <div className="glass-card p-8 mb-8">
        <div className="flex flex-col md:flex-row items-center gap-6">
          <div className="w-20 h-20 bg-gradient-to-br from-indigo-500 to-cyan-500 rounded-full flex items-center justify-center shadow-lg shadow-indigo-500/20">
            <RiUserLine className="text-3xl text-white" />
          </div>
          <div className="text-center md:text-left flex-1">
            <h2 className="text-2xl font-bold text-white mb-1">Verified Public Vault</h2>
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-3">
              <span className="text-indigo-300 font-mono text-sm">{truncateHash(address, 10, 8)}</span>
              <a
                href={`${ETHERSCAN_URL}/address/${address}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 hover:text-indigo-400 transition-colors"
              >
                <RiExternalLinkLine />
              </a>
            </div>
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 mt-3">
              <span className="flex items-center gap-1 text-xs text-slate-500">
                <RiTimeLine /> Vault Created {new Date(vaultInfo.createdAt * 1000).toLocaleDateString()}
              </span>
              <span className="flex items-center gap-1 text-xs text-emerald-400">
                <RiShieldCheckLine /> Blockchain Authenticated
              </span>
            </div>
          </div>
          <div className="bg-indigo-500/10 border border-indigo-500/20 rounded-2xl px-6 py-4 text-center">
            <span className="text-xs text-indigo-400 font-bold uppercase tracking-widest">Public Assets</span>
            <p className="text-2xl font-bold text-white">{documents.length}</p>
          </div>
        </div>
      </div>

      {/* Documents Grid */}
      <h3 className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-6 px-1">Shared Documents</h3>
      
      {documents.length === 0 ? (
        <div className="glass-card p-16 text-center">
          <RiFileTextLine className="mx-auto text-5xl text-slate-700 mb-4" />
          <h3 className="text-lg font-bold text-white mb-2">No Public Documents</h3>
          <p className="text-slate-400">This user hasn't shared any public documents in their vault yet.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {documents.map((doc, i) => (
            <div key={i} className="glass-card p-6 group hover:scale-[1.02] transition-all cursor-default">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-emerald-500/10 rounded-xl">
                  <RiCheckboxCircleFill className="text-2xl text-emerald-400" />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-white font-semibold truncate">{doc.docName}</h4>
                  <p className="text-xs text-slate-500 mt-1 uppercase tracking-tighter">{doc.docType}</p>
                  <div className="flex items-center gap-3 mt-4 pt-4 border-t border-white/5">
                    <span className="text-xs font-mono text-slate-500">{truncateHash(doc.docHash, 8, 6)}</span>
                    <span className="text-xs text-slate-600">•</span>
                    <span className="text-xs text-slate-500">{new Date(doc.timestamp * 1000).toLocaleDateString()}</span>
                  </div>
                  <div className="mt-3 flex items-center gap-1 text-[10px] text-emerald-500/60 font-bold uppercase">
                    <RiShieldCheckLine /> 100% Immutable Record
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Trust Badge */}
      <div className="mt-16 text-center">
        <div className="inline-flex items-center gap-3 px-6 py-3 bg-indigo-500/5 border border-indigo-500/10 rounded-full animate-pulse-glow">
          <RiShieldCheckLine className="text-indigo-400 text-lg" />
          <span className="text-xs text-slate-400">All records on this page are cryptographically verified by the Ethereum ledger.</span>
        </div>
        <div className="mt-6">
          <p className="text-xs text-slate-600 tracking-tighter uppercase font-bold">
            Powered by <span className="text-indigo-400">DocAuth</span> • Decentralized Document Authentication
          </p>
        </div>
      </div>
    </div>
  );
};

export default PublicVault;
