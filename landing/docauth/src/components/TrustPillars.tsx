import { motion } from "motion/react";

const pillars = [
  {
    title: "Immutable",
    desc: "Recorded once, permanent for eternity. Mathematical proof of existence that cannot be altered.",
    color: "text-primary",
  },
  {
    title: "Transparent",
    desc: "Full audit trail for every document hash. Verification status visible to any authorized stakeholder.",
    color: "text-secondary",
  },
  {
    title: "Decentralized",
    desc: "Removing single points of failure. Your records are secured by a global network of Ethereum nodes.",
    color: "text-tertiary",
  },
];

export default function TrustPillars() {
  return (
    <section className="py-24 bg-gradient-to-r from-secondary-container/5 via-primary-container/5 to-secondary-container/5 border-y border-outline-variant/10">
      <div className="max-w-7xl mx-auto px-4 md:px-10 grid grid-cols-1 md:grid-cols-3 gap-16 text-center">
        {pillars.map((pillar, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.2 }}
            viewport={{ once: true }}
            className="group"
          >
            <div className={`font-h1 text-4xl mb-4 ${pillar.color} group-hover:scale-110 transition-transform duration-500`}>
              {pillar.title}
            </div>
            <p className="text-on-surface-variant text-sm leading-relaxed">
              {pillar.desc}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
