import React, { useState, useEffect } from 'react';
import { useWeb3 } from '../context/Web3Context';
import { truncateHash } from '../utils/hash';
import { RiDashboardLine, RiFileHistoryLine, RiExternalLinkLine, RiArrowRightSLine, RiEmotionNormalLine } from 'react-icons/ri';
import toast from 'react-hot-toast';

const Dashboard = () => {
  const { contract, account } = useWeb3();
  const [docs, setDocs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDocs = async () => {
      if (!contract) return;
      try {
        const hashes = await contract.getMyDocuments();
        const details = await Promise.all(
          hashes.map(async (hash) => {
            const detail = await contract.getDocumentDetails(hash);
            return {
              hash,
              fileName: detail.fileName,
              timestamp: Number(detail.timestamp),
              revoked: detail.revoked
            };
          })
        );
        // Sort by timestamp descending
        setDocs(details.sort((a, b) => b.timestamp - a.timestamp));
      } catch (err) {
        console.error(err);
        toast.error("Failed to fetch dashboard data");
      } finally {
        setLoading(false);
      }
    };

    fetchDocs();
  }, [contract]);

  if (!account) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-32 text-center">
        <RiDashboardLine className="mx-auto text-6xl text-slate-700 mb-6" />
        <h2 className="text-2xl font-bold text-white mb-2">Connect Your Wallet</h2>
        <p className="text-slate-400">Please connect your MetaMask wallet to view your registered documents.</p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
      <div className="flex items-center justify-between mb-12">
        <div>
          <h2 className="text-3xl font-bold text-white mb-1">My Dashboard</h2>
          <p className="text-slate-400">Manage your immutable document portfolio.</p>
        </div>
        <div className="bg-indigo-500/10 border border-indigo-500/20 rounded-2xl px-6 py-4 flex flex-col items-end">
          <span className="text-xs text-indigo-400 font-bold uppercase tracking-widest">Total Secured</span>
          <span className="text-2xl font-bold text-white">{docs.length}</span>
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center py-20">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-500"></div>
        </div>
      ) : docs.length === 0 ? (
        <div className="glass-card p-20 text-center">
          <RiEmotionNormalLine className="mx-auto text-6xl text-slate-700 mb-4" />
          <h3 className="text-xl font-bold text-white mb-2">No Documents Yet</h3>
          <p className="text-slate-400 mb-8">You haven't registered any documents on the blockchain yet.</p>
          <a href="/register" className="btn-gradient inline-block">Start Registering</a>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6">
          {docs.map((doc, i) => (
            <div key={i} className="glass-card p-6 flex flex-col md:flex-row items-center justify-between gap-6 hover:translate-x-1 transition-all">
              <div className="flex items-center gap-6">
                <div className="p-4 bg-white/5 rounded-2xl">
                  <RiFileHistoryLine className="text-3xl text-indigo-400" />
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-white truncate max-w-[200px] md:max-w-md">
                    {doc.fileName}
                  </h4>
                  <div className="flex items-center gap-4 mt-1">
                    <span className="text-xs font-mono text-slate-500">{truncateHash(doc.hash, 10, 10)}</span>
                    <span className="text-xs text-slate-500">•</span>
                    <span className="text-xs text-slate-500">{new Date(doc.timestamp * 1000).toLocaleDateString()}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-4 w-full md:w-auto">
                {doc.revoked ? (
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-rose-500/10 text-rose-500 border border-rose-500/20">
                    Revoked
                  </span>
                ) : (
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
                    Active
                  </span>
                )}
                
                <a 
                  href={`https://sepolia.etherscan.io/address/${doc.hash}`} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="p-3 bg-white/5 hover:bg-white/10 rounded-xl transition-colors text-slate-400 hover:text-white"
                >
                  <RiExternalLinkLine />
                </a>
                
                <button className="flex items-center gap-2 px-4 py-2 bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-400 rounded-xl transition-all text-sm font-medium">
                  Details <RiArrowRightSLine />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Dashboard;
