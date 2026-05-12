import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { ShieldCheck, Terminal, Database } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-24 overflow-hidden px-4 md:px-10">
      {/* Animated Blockchain Node Background */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden opacity-20">
        <svg
          className="w-full h-full"
          preserveAspectRatio="xMidYMid slice"
          viewBox="0 0 200 200"
          xmlns="http://www.w3.org/2000/svg"
        >
          <g stroke="rgba(0, 212, 255, 0.2)" strokeWidth="0.5">
            <line x1="20" y1="40" x2="60" y2="20" />
            <line x1="60" y1="20" x2="100" y2="50" />
            <line x1="100" y1="50" x2="80" y2="120" />
            <line x1="80" y1="120" x2="40" y2="90" />
            <line x1="40" y1="90" x2="20" y2="40" />
            <line x1="150" y1="30" x2="180" y2="80" />
            <line x1="180" y1="80" x2="140" y2="140" />
          </g>
          <g fill="#00d4ff">
            {[
              [20, 40], [60, 20], [100, 50], [80, 120], [40, 90], [150, 30], [180, 80], [140, 140]
            ].map(([cx, cy], i) => (
              <circle
                key={i}
                cx={cx}
                cy={cy}
                r="1.5"
                className="animate-pulse"
                style={{ animationDelay: `${i * 0.5}s` }}
              />
            ))}
          </g>
        </svg>
      </div>

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="text-left"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass mb-8 border-primary-container/20">
            <span className="text-xs font-label-caps text-primary tracking-tight">⛓ BGI Hackathon 2026 | Live on Sepolia</span>
          </div>
          <h1 className="font-h1 text-4xl md:text-6xl mb-6 text-on-surface leading-tight uppercase font-bold">
            The Future of Document Trust is <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-container to-secondary">Decentralized</span>
          </h1>
          <p className="font-body-lg text-on-surface-variant mb-10 max-w-xl text-lg leading-relaxed">
            DocAuth creates immutable cryptographic fingerprints on the Ethereum blockchain. Secure your credentials with mathematical certainty.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link to="/register" className="bg-primary-container text-background px-8 py-4 rounded-lg font-h2 text-sm tracking-widest uppercase shadow-[0_0_15px_#00d4ff33] hover:scale-105 transition-all font-black text-center">
              Register Document
            </Link>
            <Link to="/verify" className="glass px-8 py-4 rounded-lg font-h2 text-sm tracking-widest uppercase hover:scale-105 transition-all font-black text-on-surface text-center">
              Verify Now
            </Link>
          </div>

          <div className="mt-16 flex gap-12 border-t border-outline-variant/10 pt-8">
            <div>
              <div className="text-2xl font-h2 text-primary-container">2.4M+</div>
              <div className="text-[10px] font-label-caps text-outline uppercase tracking-tighter">Authenticated</div>
            </div>
            <div>
              <div className="text-2xl font-h2 text-secondary">150+</div>
              <div className="text-[10px] font-label-caps text-outline uppercase tracking-tighter">Active Nodes</div>
            </div>
            <div>
              <div className="text-2xl font-h2 text-green-400">0ms</div>
              <div className="text-[10px] font-label-caps text-outline uppercase tracking-tighter">Tamper Latency</div>
            </div>
          </div>
        </motion.div>

        <div className="relative hidden lg:block h-[500px]">
          {/* Floating Cards */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 2, repeat: Infinity, repeatType: "mirror", ease: "easeInOut" }}
            className="absolute top-0 right-0 glass p-6 rounded-2xl w-64"
          >
            <div className="flex items-center gap-3 mb-4 text-primary-container">
              <ShieldCheck className="w-5 h-5" />
              <span className="font-label-caps text-xs">AUTHENTIC</span>
            </div>
            <div className="h-12 bg-white/5 rounded flex items-center justify-center mb-2 overflow-hidden relative">
              <div className="w-full h-1 bg-primary-container/20 mx-4 rounded overflow-hidden">
                <motion.div
                  initial={{ width: "30%" }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="h-full bg-primary-container rounded"
                />
              </div>
            </div>
            <div className="text-[10px] font-code-sm text-outline">ID: 0x8a72...2e4f</div>
          </motion.div>

          <motion.div
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 2.5, repeat: Infinity, repeatType: "mirror", ease: "easeInOut", delay: 0.5 }}
            className="absolute top-1/3 left-0 glass p-6 rounded-2xl w-80 translate-x-12"
          >
            <div className="flex items-center gap-3 mb-3 text-secondary">
              <Terminal className="w-5 h-5" />
              <span className="font-label-caps text-xs">SHA-256 HASH</span>
            </div>
            <div className="font-code-sm text-[10px] text-on-surface break-all opacity-80">
              f2956271975272b5a33900632871239...
            </div>
            <div className="mt-4 flex justify-between items-center">
              <span className="text-[9px] text-outline italic">Status: COMMITTED</span>
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
            </div>
          </motion.div>

          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 2.2, repeat: Infinity, repeatType: "mirror", ease: "easeInOut", delay: 1 }}
            className="absolute bottom-4 right-12 glass p-6 rounded-2xl w-64"
          >
            <div className="flex items-center gap-3 mb-2 text-tertiary">
              <Database className="w-5 h-5" />
              <span className="font-label-caps text-xs">ETHEREUM BLOCK</span>
            </div>
            <div className="font-h2 text-xl text-on-surface mb-1">#18,294,031</div>
            <div className="text-[10px] text-outline">Timestamp: 12s ago</div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
