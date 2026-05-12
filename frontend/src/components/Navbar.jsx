import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useWeb3 } from '../context/Web3Context';
import { truncateHash } from '../utils/hash';
import { APP_NAME } from '../utils/constants';
import { RiShieldCheckFill, RiMenuFoldLine, RiWallet3Line } from 'react-icons/ri';

const Navbar = () => {
  const { account, connectWallet, isCorrectNetwork, switchNetwork } = useWeb3();
  const location = useLocation();

  const navLinks = [
    { name: 'Register', path: '/register' },
    { name: 'Single Verify', path: '/verify' },
    { name: 'Batch Verify', path: '/batch-verify' },
    { name: 'Dashboard', path: '/dashboard' },
    { name: '🔐 Vault', path: '/vault' },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-white/10 bg-slate-950/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center gap-2 group">
            <Link to="/" className="flex items-center gap-2">
              <RiShieldCheckFill className="text-3xl text-indigo-500 group-hover:text-cyan-400 transition-colors" />
              <span className="text-2xl font-bold text-gradient">{APP_NAME}</span>
            </Link>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm font-medium transition-colors hover:text-indigo-400 ${
                  location.pathname === link.path ? 'text-indigo-400' : 'text-slate-300'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-4">
            {!isCorrectNetwork && account && (
              <button
                onClick={switchNetwork}
                className="hidden lg:block text-xs font-bold text-rose-400 border border-rose-400/30 px-3 py-1.5 rounded-full hover:bg-rose-400/10 transition-all"
              >
                Wrong Network
              </button>
            )}
            
            <button
              onClick={connectWallet}
              className="flex items-center gap-2 btn-gradient !py-2 !px-4 text-sm"
            >
              <RiWallet3Line />
              {account ? truncateHash(account) : 'Connect Wallet'}
            </button>
            
            <button className="md:hidden text-2xl text-slate-300">
              <RiMenuFoldLine />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
