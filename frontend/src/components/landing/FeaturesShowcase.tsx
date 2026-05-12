import { motion } from "motion/react";
import { MousePointer2, Layers, Award, ArrowRight } from "lucide-react";

export default function FeaturesShowcase() {
  const mainFeatures = [
    {
      title: "Drag & Drop Verifier",
      desc: "Instant proof of existence and integrity checks for any PDF or image document.",
      icon: MousePointer2,
      color: "text-primary-container",
      borderColor: "border-primary-container/20",
      themeColor: "text-primary",
      status: "Live Feature",
    },
    {
      title: "Batch Verification",
      desc: "Enterprise-grade processing for verifying hundreds of documents in a single transaction.",
      icon: Layers,
      color: "text-secondary",
      borderColor: "border-secondary/20",
      themeColor: "text-secondary",
      status: "Live Feature",
    },
    {
      title: "Auth Certificates",
      desc: "Generate verifiable QR-coded PDF certificates anchored to the blockchain record.",
      icon: Award,
      color: "text-tertiary",
      borderColor: "border-tertiary/20",
      themeColor: "text-tertiary",
      status: "Live Feature",
    },
  ];

  const auditFeatures = [
    {
      title: "Immutable Provenance",
      desc: "Every registration creates a permanent, non-fungible history of the document.",
      tags: ["Solidity", "ERC-721"],
    },
    {
      title: "Web3 Architecture",
      desc: "Lightning fast edge-delivered verification with seamless wallet integration.",
      tags: ["Ethers.js", "Vercel"],
    },
    {
      title: "Battle-Tested",
      desc: "Rigorous smart contract auditing ensuring zero-vulnerability anchor points.",
      tags: ["Hardhat", "Testing"],
    },
  ];

  return (
    <section id="features" className="py-24 bg-surface-container-lowest/20">
      <div className="max-w-7xl mx-auto px-4 md:px-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {mainFeatures.map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="glass p-10 rounded-3xl group relative overflow-hidden h-full flex flex-col"
            >
              <div className={`absolute top-4 right-4 bg-white/5 ${f.color} px-3 py-1 rounded-full text-[9px] font-label-caps border ${f.borderColor}`}>
                ● {f.status}
              </div>
              <f.icon className={`${f.color} w-10 h-10 mb-6`} />
              <h4 className="font-h2 text-xl mb-4">{f.title}</h4>
              <p className="text-on-surface-variant text-sm leading-relaxed mb-6 flex-grow">{f.desc}</p>
              <div className={`mt-auto flex items-center text-xs ${f.themeColor} font-label-caps group-hover:translate-x-2 transition-all cursor-pointer`}>
                Launch Tool <ArrowRight className="w-3 h-3 ml-1" />
              </div>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {auditFeatures.map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="glass p-8 rounded-2xl group"
            >
              <div className="flex gap-2 mb-6">
                {f.tags.map((tag) => (
                  <span key={tag} className="bg-white/5 text-[9px] px-2 py-1 rounded font-label-caps border border-white/10 text-on-surface-variant">
                    {tag}
                  </span>
                ))}
              </div>
              <h5 className="font-h2 text-base mb-2">{f.title}</h5>
              <p className="text-on-surface-variant text-sm">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
