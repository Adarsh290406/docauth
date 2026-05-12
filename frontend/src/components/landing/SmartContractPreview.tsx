import { motion } from "motion/react";
import { Check, ExternalLink } from "lucide-react";

export default function SmartContractPreview() {
  const code = `contract DocAuthRegistry {
  mapping(bytes32 => Document) public documents;

  function registerHash(bytes32 _hash) external {
    require(documents[_hash].timestamp == 0, "Already exists");
    documents[_hash] = Document({
      author: msg.sender,
      timestamp: block.timestamp
    });
    emit DocumentRegistered(_hash, msg.sender);
  }
}`;

  return (
    <section className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-h2 text-3xl text-on-surface mb-6 uppercase tracking-widest">Protocol Logic</h2>
            <p className="text-on-surface-variant mb-8 leading-relaxed">
              Our Smart Contract is fully open-source and verified on Etherscan. No hidden logic, no centralized authority—just pure mathematical validation.
            </p>
            <ul className="space-y-4 mb-10">
              {[
                "ERC-721 based document anchoring",
                "Multi-sig authority control",
                "Event-driven provenance tracking",
              ].map((text, i) => (
                <li key={i} className="flex items-center gap-3 text-sm text-primary">
                  <Check className="w-4 h-4" /> {text}
                </li>
              ))}
            </ul>
            <a href="#" className="text-primary-container font-label-caps text-xs flex items-center gap-2 hover:underline">
              View on Etherscan <ExternalLink className="w-3 h-3" />
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-[#080B12] rounded-2xl p-6 border border-outline-variant/30 font-code-sm text-[11px] leading-6 overflow-hidden shadow-2xl relative"
          >
            <div className="flex gap-2 mb-4 border-b border-outline-variant/20 pb-4">
              <div className="w-2.5 h-2.5 rounded-full bg-red-500/50"></div>
              <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/50"></div>
              <div className="w-2.5 h-2.5 rounded-full bg-green-500/50"></div>
            </div>
            <div className="text-on-surface-variant">
              <span className="text-secondary">contract</span> <span className="text-primary-container">DocAuthRegistry</span> {"{"}
              <br />
              &nbsp;&nbsp;<span className="text-secondary">mapping</span>(bytes32 =&gt; Document) <span className="text-secondary">public</span> documents;
              <br />
              <br />
              &nbsp;&nbsp;<span className="text-secondary">function</span> <span className="text-primary">registerHash</span>(bytes32 _hash) <span className="text-secondary">external</span> {"{"}
              <br />
              &nbsp;&nbsp;&nbsp;&nbsp;require(documents[_hash].timestamp == 0, <span className="text-tertiary">"Already exists"</span>);
              <br />
              &nbsp;&nbsp;&nbsp;&nbsp;documents[_hash] = Document({"{"}
              <br />
              &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;author: msg.sender,
              <br />
              &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;timestamp: block.timestamp
              <br />
              &nbsp;&nbsp;&nbsp;&nbsp;{"}"});
              <br />
              &nbsp;&nbsp;&nbsp;&nbsp;emit DocumentRegistered(_hash, msg.sender);
              <br />
              &nbsp;&nbsp;{"}"}
              <br />
              {"}"}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
