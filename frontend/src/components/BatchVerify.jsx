import React, { useState } from 'react';
import { useWeb3 } from '../context/Web3Context';
import { computeBatchHashes, truncateHash } from '../utils/hash';
import { RiFileList3Line, RiCheckDoubleLine, RiLoader4Line, RiCloseCircleLine, RiCheckboxCircleLine } from 'react-icons/ri';
import toast from 'react-hot-toast';

const BatchVerify = () => {
  const { contract } = useWeb3();
  const [files, setFiles] = useState([]);
  const [results, setResults] = useState(null);
  const [verifying, setVerifying] = useState(false);

  const handleFiles = (e) => {
    const selected = Array.from(e.target.files);
    if (selected.length > 20) {
      toast.error("Max 20 files allowed for batch processing");
      return;
    }
    setFiles(selected);
    setResults(null);
  };

  const handleBatchVerify = async () => {
    if (!contract) {
      toast.error("Connect wallet to verify");
      return;
    }

    setVerifying(true);
    const toastId = toast.loading("Computing hashes and verifying...");

    try {
      const hashes = await computeBatchHashes(files);
      const verifyResults = await contract.verifyBatch(hashes);
      
      const combined = files.map((file, i) => ({
        name: file.name,
        hash: hashes[i],
        exists: verifyResults[i]
      }));
      
      setResults(combined);
      toast.success("Batch verification complete!", { id: toastId });
    } catch (err) {
      console.error(err);
      toast.error("Batch verification failed", { id: toastId });
    } finally {
      setVerifying(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold text-white mb-2">Batch Verification</h2>
        <p className="text-slate-400">Validate multiple files against the blockchain in one go.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 space-y-6">
          <div className="glass-card p-8">
            <h3 className="text-lg font-semibold text-white mb-6">Upload Files</h3>
            <div className="relative border-2 border-dashed border-white/10 rounded-xl hover:border-indigo-500/30 p-10 text-center transition-all">
              <input
                type="file"
                multiple
                onChange={handleFiles}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              />
              <RiFileList3Line className="mx-auto text-4xl text-slate-500 mb-4" />
              <p className="text-sm text-slate-400">Select up to 20 files</p>
            </div>
            {files.length > 0 && (
              <div className="mt-8">
                <button
                  onClick={handleBatchVerify}
                  disabled={verifying}
                  className="btn-gradient w-full flex items-center justify-center gap-2"
                >
                  {verifying ? <RiLoader4Line className="animate-spin" /> : <RiCheckDoubleLine />}
                  {verifying ? 'Verifying...' : `Verify ${files.length} Files`}
                </button>
                <button
                  onClick={() => {setFiles([]); setResults(null);}}
                  className="w-full mt-4 text-sm text-slate-500 hover:text-white transition-colors"
                >
                  Clear All
                </button>
              </div>
            )}
          </div>
        </div>

        <div className="lg:col-span-2">
          {files.length === 0 ? (
            <div className="glass-card h-full flex flex-col items-center justify-center p-20 text-slate-600">
              <RiFileList3Line className="text-6xl mb-4 opacity-20" />
              <p>No files selected for verification</p>
            </div>
          ) : (
            <div className="glass-card overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="bg-white/5 border-b border-white/10">
                    <tr>
                      <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">File Name</th>
                      <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Status</th>
                      <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">On-Chain Hash</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {files.map((file, i) => {
                      const result = results ? results[i] : null;
                      return (
                        <tr key={i} className="hover:bg-white/[0.02] transition-colors">
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-3">
                              <RiFileList3Line className="text-slate-500" />
                              <span className="text-sm text-slate-300 font-medium truncate max-w-[150px]">
                                {file.name}
                              </span>
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            {!results ? (
                              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-500/10 text-slate-400">
                                Pending
                              </span>
                            ) : result.exists ? (
                              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                                <RiCheckboxCircleLine /> Authenticated
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-rose-500/10 text-rose-400 border border-rose-500/30">
                                <RiCloseCircleLine /> Not Found
                              </span>
                            )}
                          </td>
                          <td className="px-6 py-4 text-xs font-mono text-slate-500">
                            {results ? truncateHash(results[i].hash, 10, 10) : '—'}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BatchVerify;
