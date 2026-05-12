import React from 'react';
import { Link } from 'react-router-dom';
import { RiShieldFlashLine, RiShieldCheckLine, RiHistoryLine } from 'react-icons/ri';

const HeroSection = () => {
  return (
    <div className="relative isolate overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <div className="mb-8 flex justify-center">
            <div className="relative rounded-full px-3 py-1 text-sm leading-6 text-slate-400 ring-1 ring-white/10 hover:ring-white/20">
              New: Batch verification now supported.{' '}
              <Link to="/batch-verify" className="font-semibold text-indigo-400">
                <span className="absolute inset-0" aria-hidden="true" />
                Read more <span aria-hidden="true">&rarr;</span>
              </Link>
            </div>
          </div>
          
          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl">
            Authenticate Documents on the <span className="text-gradient">Blockchain</span>
          </h1>
          <p className="mt-6 text-lg leading-8 text-slate-300">
            Immutable document verification powered by Ethereum. Register, verify, and manage your official documents with cryptographic certainty.
          </p>
          
          <div className="mt-10 flex items-center justify-center gap-x-6">
            <Link to="/register" className="btn-gradient">
              Register Document
            </Link>
            <Link to="/verify" className="text-sm font-semibold leading-6 text-white hover:text-indigo-400 transition-colors">
              Verify Record <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>

        <div className="mt-20 grid grid-cols-1 gap-8 sm:grid-cols-3">
          {[
            {
              icon: <RiShieldFlashLine />,
              title: 'Immutable Proof',
              desc: 'Hashes are stored forever on the blockchain ledger.'
            },
            {
              icon: <RiShieldCheckLine />,
              title: 'Crystal Clear',
              desc: 'Publicly verifiable evidence of document existence and date.'
            },
            {
              icon: <RiHistoryLine />,
              title: 'Full History',
              desc: 'Track document ownership and revocations in real-time.'
            }
          ].map((feature, i) => (
            <div key={i} className="glass-card p-8 group">
              <div className="text-3xl text-indigo-400 mb-4 group-hover:scale-110 transition-transform">
                {feature.icon}
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">{feature.title}</h3>
              <p className="text-sm text-slate-400">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
      
      {/* Background Decor */}
      <div className="absolute top-0 -z-10 h-full w-full opacity-10 blur-3xl" aria-hidden="true">
        <div className="aspect-[1108/632] w-[69.25rem] bg-gradient-to-r from-[#80caff] to-[#4f46e5]" />
      </div>
    </div>
  );
};

export default HeroSection;
