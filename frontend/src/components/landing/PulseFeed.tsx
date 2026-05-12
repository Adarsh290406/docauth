import { motion } from "motion/react";

const feedItems = [
  { time: "12:04:22", tx: "TX-0x11", org: "EduCert", file: "Priya_S.pdf", status: "ANCHORED", color: "text-primary-container" },
  { time: "12:04:15", tx: "TX-0x92", org: "LegalDoc", file: "Contract_V2.docx", status: "COMMITTED", color: "text-secondary" },
  { time: "12:03:55", tx: "TX-0x45", org: "Medical", file: "Scan_Results.jpg", status: "VERIFIED", color: "text-tertiary" },
  { time: "12:03:40", tx: "TX-0x77", org: "Corp", file: "Q3_Balance.pdf", status: "SECURED", color: "text-primary-container" },
  { time: "12:03:22", tx: "TX-0x22", org: "Gov", file: "ID_Verification", status: "SIGNED", color: "text-secondary" },
  { time: "12:02:50", tx: "TX-0x10", org: "EduCert", file: "Degree_Final.pdf", status: "ANCHORED", color: "text-tertiary" },
  { time: "12:02:12", tx: "TX-0x88", org: "LegalDoc", file: "NDA_Draft.pdf", status: "COMMITTED", color: "text-primary-container" },
];

const techStack = ["Solidity", "Hardhat", "React.js", "TailwindCSS", "Ethers.js", "MetaMask SDK", "Vercel Edge"];

export default function PulseFeed() {
  return (
    <section className="py-24 px-4 md:px-10 max-w-7xl mx-auto">
      <div className="flex items-center gap-4 mb-8">
        <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-pulse shadow-[0_0_8px_#ef4444]"></span>
        <h2 className="font-h2 text-on-surface uppercase text-xl tracking-wider">Global Pulse Feed</h2>
      </div>

      <div className="bg-[#080B12] border border-outline-variant/30 rounded-xl p-8 font-code-sm text-[12px] h-[320px] relative overflow-hidden shadow-2xl">
        <div className="flex flex-col gap-4 text-green-400/80 terminal-scroll h-full overflow-y-auto">
          {feedItems.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className="flex flex-wrap gap-4"
            >
              <span className="text-outline">{item.time}</span>
              <span className={item.color}>{item.tx}</span>
              <span className="text-on-surface-variant">| {item.org} | {item.file} |</span>
              <span className="text-green-400">✓ {item.status}</span>
            </motion.div>
          ))}
          <div className="mt-4 text-green-400/50 italic opacity-50">root@docauth-sepolia-node:~_</div>
        </div>

        {/* Scanning Line overlay */}
        <motion.div
          animate={{ top: ["0%", "100%"] }}
          transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
          className="absolute left-0 right-0 h-20 bg-gradient-to-b from-transparent via-green-500/5 to-transparent pointer-events-none"
        />
      </div>

      {/* Tech Stack Pills */}
      <div className="mt-12 flex flex-wrap justify-center gap-3">
        {techStack.map((tech) => (
          <span
            key={tech}
            className="px-4 py-1.5 rounded-full glass border-white/5 text-[10px] font-label-caps text-outline hover:text-primary transition-colors cursor-default"
          >
            {tech}
          </span>
        ))}
      </div>
    </section>
  );
}
