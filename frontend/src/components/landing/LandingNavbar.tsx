import { motion } from "motion/react";
import { Wallet } from "lucide-react";
import { Link } from "react-router-dom";

export default function LandingNavbar() {
  return (
    <nav className="fixed w-full top-0 z-50 bg-background/60 backdrop-blur-xl border-b border-outline-variant/20 h-20">
      <div className="flex justify-between items-center px-6 md:px-10 max-w-7xl mx-auto h-full">
        <Link to="/" className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-primary-container shadow-[0_0_10px_#00d4ff]"></span>
          <span className="font-h2 text-primary-container text-2xl tracking-tighter">DocAuth</span>
        </Link>
        
        <div className="hidden md:flex items-center gap-8">
          {["Features", "How It Works"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase().replace(/\s+/g, "-")}`}
              className="text-on-surface-variant hover:text-primary transition-colors text-sm font-semibold tracking-wide"
            >
              {item}
            </a>
          ))}
          <Link to="/verify" className="text-on-surface-variant hover:text-primary transition-colors text-sm font-semibold tracking-wide">Verify</Link>
          <Link to="/dashboard" className="text-on-surface-variant hover:text-primary transition-colors text-sm font-semibold tracking-wide">Dashboard</Link>
        </div>

        <Link to="/dashboard">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-secondary-container text-white px-6 py-2.5 rounded-lg font-label-caps text-xs tracking-widest flex items-center gap-2 shadow-[0_0_15px_rgba(96,1,209,0.3)] hover:shadow-[0_0_30px_rgba(96,1,209,0.6)] transition-all"
          >
            <Wallet className="w-4 h-4" />
            Launch App
          </motion.button>
        </Link>
      </div>
    </nav>
  );
}
