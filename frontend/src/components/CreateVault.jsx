import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ethers } from 'ethers';
import { useWeb3 } from '../context/Web3Context';
import { useVault } from '../context/VaultContext';
import { hashPAN } from '../utils/hash';
import {
  RiShieldKeyholeLine, RiLockPasswordLine, RiIdCardLine,
  RiArrowRightLine, RiInformationLine, RiCheckDoubleLine,
  RiEyeLine, RiEyeOffLine
} from 'react-icons/ri';
import toast from 'react-hot-toast';

const CreateVault = () => {
  const { account, isCorrectNetwork } = useWeb3();
  const { vaultContract, hasVault, refreshVaultStatus } = useVault();
  const navigate = useNavigate();

  const [pan, setPan] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [creating, setCreating] = useState(false);
  const [step, setStep] = useState(1); // 1=form, 2=confirm, 3=success

  const panRegex = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;
  const isPanValid = panRegex.test(pan.toUpperCase());
  const isPasswordValid = password.length >= 6;
  const passwordsMatch = password === confirmPassword;
  const canSubmit = isPanValid && isPasswordValid && passwordsMatch;

  const handleCreate = async () => {
    if (!account) return toast.error("Please connect your MetaMask wallet first");
    if (!isCorrectNetwork) return toast.error("Please switch to Sepolia Testnet");
    if (!vaultContract) return toast.error("Vault contract not available");
    if (hasVault) return toast.error("You already have a vault!");

    setCreating(true);
    const loadingToast = toast.loading("Creating your identity vault...");

    try {
      const panHash = hashPAN(pan, password);
      // ethers.js v6 uses zeroPadValue for bytes32
      const bytes32Hash = ethers.zeroPadValue(panHash, 32);

      const tx = await vaultContract.createVault(bytes32Hash);
      toast.loading("Confirming on blockchain...", { id: loadingToast });
      await tx.wait();

      toast.success("🎉 Identity vault created!", { id: loadingToast });
      await refreshVaultStatus();
      setStep(3);

      setTimeout(() => navigate('/vault'), 2000);
    } catch (err) {
      console.error('Vault creation error:', err);
      const msg = err?.reason || err?.shortMessage || err?.message || 'Creation failed';
      toast.error(msg, { id: loadingToast });
    } finally {
      setCreating(false);
    }
  };

  if (!account) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-32 text-center">
        <RiShieldKeyholeLine className="mx-auto text-6xl text-slate-700 mb-6" />
        <h2 className="text-2xl font-bold text-white mb-2">Connect Your Wallet</h2>
        <p className="text-slate-400">Connect MetaMask to create your decentralized identity.</p>
      </div>
    );
  }

  if (hasVault) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-32 text-center">
        <RiCheckDoubleLine className="mx-auto text-6xl text-emerald-400 mb-6" />
        <h2 className="text-2xl font-bold text-white mb-2">Vault Already Created</h2>
        <p className="text-slate-400 mb-8">Your identity vault is active on the blockchain.</p>
        <button onClick={() => navigate('/vault')} className="btn-gradient">
          Go to My Vault <RiArrowRightLine className="inline ml-2" />
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold text-white mb-2">Create Your Identity Vault</h2>
        <p className="text-slate-400">Secure your PAN-linked identity on the Ethereum blockchain.</p>
      </div>

      {/* Progress Steps */}
      <div className="flex items-center justify-center gap-4 mb-10">
        {[1, 2, 3].map((s) => (
          <div key={s} className="flex items-center gap-2">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold
              ${step >= s
                ? 'bg-gradient-to-r from-indigo-600 to-cyan-500 text-white'
                : 'bg-white/5 border border-white/10 text-slate-500'
              }`}>
              {s}
            </div>
            {s < 3 && <div className={`w-16 h-0.5 ${step > s ? 'bg-indigo-500' : 'bg-white/10'}`} />}
          </div>
        ))}
      </div>

      <div className="glass-card p-10">
        {step === 1 && (
          <div className="space-y-6">
            {/* PAN Input */}
            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-slate-300 mb-2">
                <RiIdCardLine className="text-indigo-400" /> PAN Card Number
              </label>
              <input
                type="text"
                maxLength={10}
                value={pan}
                onChange={(e) => setPan(e.target.value.toUpperCase())}
                placeholder="ABCDE1234F"
                className="w-full bg-slate-950 border border-white/10 rounded-xl px-6 py-4 text-white font-mono tracking-widest text-lg focus:outline-none focus:border-indigo-500/50 uppercase"
              />
              {pan.length > 0 && (
                <p className={`text-xs mt-2 ${isPanValid ? 'text-emerald-400' : 'text-rose-400'}`}>
                  {isPanValid ? '✓ Valid PAN format' : '✗ Must be 10 characters: 5 letters + 4 digits + 1 letter'}
                </p>
              )}
            </div>

            {/* Password */}
            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-slate-300 mb-2">
                <RiLockPasswordLine className="text-indigo-400" /> Create Vault Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Minimum 6 characters"
                  className="w-full bg-slate-950 border border-white/10 rounded-xl px-6 py-4 text-white focus:outline-none focus:border-indigo-500/50 pr-12"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
                >
                  {showPassword ? <RiEyeOffLine /> : <RiEyeLine />}
                </button>
              </div>
            </div>

            {/* Confirm Password */}
            <div>
              <label className="text-sm font-medium text-slate-300 mb-2 block">Confirm Password</label>
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Re-enter your password"
                className="w-full bg-slate-950 border border-white/10 rounded-xl px-6 py-4 text-white focus:outline-none focus:border-indigo-500/50"
              />
              {confirmPassword.length > 0 && !passwordsMatch && (
                <p className="text-xs mt-2 text-rose-400">✗ Passwords do not match</p>
              )}
            </div>

            {/* Privacy Notice */}
            <div className="flex items-start gap-3 p-4 bg-amber-500/5 border border-amber-500/10 rounded-xl">
              <RiInformationLine className="text-amber-400 text-xl flex-shrink-0 mt-0.5" />
              <p className="text-xs text-slate-400">
                Your PAN number is <strong className="text-amber-300">hashed locally using SHA-256</strong> before touching the blockchain.
                The raw PAN never leaves your browser and cannot be reverse-engineered from the hash.
              </p>
            </div>

            <button
              onClick={() => setStep(2)}
              disabled={!canSubmit}
              className="btn-gradient w-full disabled:opacity-30 disabled:cursor-not-allowed"
            >
              Review & Create <RiArrowRightLine className="inline ml-2" />
            </button>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6">
            <h3 className="text-xl font-bold text-white mb-4">Confirm Your Identity</h3>

            <div className="bg-slate-950 p-6 rounded-2xl border border-white/5 space-y-4">
              <div className="flex justify-between">
                <span className="text-sm text-slate-500">PAN</span>
                <span className="text-slate-300 font-mono">
                  {pan.slice(0, 3)}{'•'.repeat(4)}{pan.slice(-3)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-slate-500">Wallet</span>
                <span className="text-slate-300 font-mono text-sm">
                  {account.slice(0, 8)}...{account.slice(-6)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-slate-500">Network</span>
                <span className="text-emerald-400 text-sm">Sepolia Testnet</span>
              </div>
              <div className="pt-4 border-t border-white/5">
                <span className="text-xs text-slate-500 uppercase tracking-widest block mb-2">Identity Hash Preview</span>
                <p className="text-indigo-300 font-mono text-xs break-all">{hashPAN(pan, password)}</p>
              </div>
            </div>

            <div className="flex gap-4">
              <button
                onClick={() => setStep(1)}
                className="flex-1 py-3 bg-white/5 border border-white/10 text-white rounded-xl hover:bg-white/10 transition-all"
              >
                ← Back
              </button>
              <button
                onClick={handleCreate}
                disabled={creating}
                className="flex-1 btn-gradient flex items-center justify-center gap-2"
              >
                {creating ? (
                  <span className="animate-spin rounded-full h-5 w-5 border-b-2 border-white" />
                ) : (
                  <RiShieldKeyholeLine className="text-xl" />
                )}
                {creating ? 'Creating...' : 'Create Vault'}
              </button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="text-center py-8">
            <div className="w-20 h-20 mx-auto mb-6 bg-emerald-500/10 rounded-full flex items-center justify-center">
              <RiCheckDoubleLine className="text-4xl text-emerald-400" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">Vault Created Successfully!</h3>
            <p className="text-slate-400 mb-2">Your decentralized identity is now live on Ethereum.</p>
            <p className="text-sm text-slate-500">Redirecting to your vault...</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default CreateVault;
