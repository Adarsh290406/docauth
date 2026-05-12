import { motion } from "motion/react";
import { Upload, Fingerprint, Link as LinkIcon, UserCheck } from "lucide-react";

const steps = [
  {
    title: "1. Upload",
    desc: "Secure drop on local node. Files never leave your browser.",
    icon: Upload,
    color: "text-primary-container",
    borderColor: "border-primary-container/30",
  },
  {
    title: "2. Hash",
    desc: "Cryptographic fingerprint generated via SHA-256 instantly.",
    icon: Fingerprint,
    color: "text-secondary",
    borderColor: "border-secondary/30",
  },
  {
    title: "3. Anchor",
    desc: "Commit fingerprint to Ethereum via DocAuth Smart Contract.",
    icon: LinkIcon,
    color: "text-tertiary",
    borderColor: "border-tertiary/30",
  },
  {
    title: "4. Verify",
    desc: "One-click universal validation for any ecosystem stakeholder.",
    icon: UserCheck,
    color: "text-primary",
    borderColor: "border-primary/30",
  },
];

export default function ProtocolPipeline() {
  return (
    <section id="how-it-works" className="py-24 px-4 md:px-10 max-w-7xl mx-auto overflow-hidden">
      <div className="text-center mb-20">
        <h2 className="font-h2 text-3xl text-on-surface uppercase mb-4 tracking-wider">Protocol Pipeline</h2>
        <p className="text-on-surface-variant max-w-xl mx-auto">Absolute verification in four simple phases.</p>
      </div>

      <div className="relative flex flex-col md:flex-row justify-between items-start gap-12">
        {/* Connection Line */}
        <div className="absolute top-12 left-0 w-full h-[1px] bg-outline-variant/30 hidden md:block overflow-hidden">
          <motion.div
            initial={{ left: "-100%" }}
            animate={{ left: "100%" }}
            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
            className="absolute top-0 h-full w-24 bg-primary-container shadow-[0_0_15px_#00d4ff]"
          />
        </div>

        {steps.map((step, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.2 }}
            viewport={{ once: true }}
            className="relative z-10 flex flex-col items-center text-center w-full md:w-1/4 group"
          >
            <div className={`w-24 h-24 rounded-2xl glass ${step.borderColor} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500`}>
              <step.icon className={`${step.color} w-10 h-10`} />
            </div>
            <h3 className="font-h2 text-lg mb-2">{step.title}</h3>
            <p className="text-on-surface-variant text-sm px-4 leading-relaxed">{step.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
