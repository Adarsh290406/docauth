import React from 'react';
import { HACKATHON_NAME, APP_NAME } from '../utils/constants';
import { RiGithubFill, RiTwitterXFill, RiGlobalLine } from 'react-icons/ri';

const Footer = () => {
  return (
    <footer className="w-full border-t border-white/10 bg-slate-950 mt-20">
      <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <span className="text-xl font-bold text-gradient">{APP_NAME}</span>
            <p className="mt-4 text-sm text-slate-400 max-w-xs">
              Securing historical data and official documents on the Ethereum blockchain with absolute transparency and permanence.
            </p>
          </div>
          
          <div className="flex flex-col gap-4">
            <h4 className="text-white font-semibold">Project</h4>
            <a href="#" className="text-sm text-slate-400 hover:text-indigo-400 transition-colors">Documentation</a>
            <a href="#" className="text-sm text-slate-400 hover:text-indigo-400 transition-colors">Smart Contract</a>
            <a href="#" className="text-sm text-slate-400 hover:text-indigo-400 transition-colors">Verify Flow</a>
          </div>

          <div className="flex flex-col gap-4">
            <h4 className="text-white font-semibold">Connect</h4>
            <div className="flex items-center gap-4 text-2xl text-slate-400">
              <RiGithubFill className="hover:text-white cursor-pointer transition-colors" />
              <RiTwitterXFill className="hover:text-white cursor-pointer transition-colors" />
              <RiGlobalLine className="hover:text-white cursor-pointer transition-colors" />
            </div>
            <div className="mt-4 p-3 rounded-lg bg-indigo-500/10 border border-indigo-500/20">
              <span className="text-xs font-bold text-indigo-400 uppercase tracking-tighter">Official Submission</span>
              <p className="text-sm text-slate-300 font-medium">{HACKATHON_NAME} 2026</p>
            </div>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-white/5 text-center">
          <p className="text-xs text-slate-500">
            &copy; {new Date().getFullYear()} {APP_NAME}. All rights reserved under decentralized governance.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
