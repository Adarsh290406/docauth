import { motion } from "motion/react";
import { CloudUpload, CheckCircle2, AlertTriangle } from "lucide-react";
import { Link } from "react-router-dom";

export default function VerificationEngine() {
  return (
    <section id="verify" className="py-24 px-4 md:px-10 max-w-7xl mx-auto">
      <h2 className="font-h2 text-3xl text-center mb-16 uppercase tracking-widest text-on-surface">Verification Engine</h2>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Drop Zone */}
        <motion.div
          whileHover={{ backgroundColor: "rgba(255, 255, 255, 0.05)" }}
          className="glass p-12 rounded-[2rem] border-dashed border-primary-container/30 flex flex-col items-center justify-center min-h-[400px] cursor-pointer"
        >
          <div className="w-20 h-20 bg-primary-container/10 rounded-full flex items-center justify-center mb-8 border border-primary-container/20">
            <CloudUpload className="text-primary-container w-10 h-10 animate-bounce" />
          </div>
          <p className="font-h2 text-xl mb-4">Select Document</p>
          <p className="text-on-surface-variant text-sm text-center max-w-xs mb-8">
            Drag & drop your document here to verify its blockchain status instantly.
          </p>
          <Link to="/verify" className="bg-white/10 hover:bg-white/20 text-white px-8 py-3 rounded-lg font-label-caps text-xs tracking-widest transition-all">
            Browse Files
          </Link>
        </motion.div>

        {/* Result States */}
        <div className="flex flex-col gap-6">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="glass p-8 rounded-2xl border-l-4 border-l-green-400 bg-green-400/5"
          >
            <div className="flex items-start gap-4">
              <CheckCircle2 className="text-green-400 w-8 h-8 flex-shrink-0" />
              <div>
                <div className="font-label-caps text-green-400 text-sm mb-2">VERDICT: AUTHENTIC</div>
                <p className="text-sm text-on-surface mb-4">Cryptographic signature matches the on-chain record exactly.</p>
                <div className="grid grid-cols-2 gap-4 text-[10px] font-code-sm text-outline">
                  <div>BLOCK: #18294101</div>
                  <div>BY: 0xDocAuth...Admin</div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="glass p-8 rounded-2xl border-l-4 border-l-error bg-error/5 opacity-50"
          >
            <div className="flex items-start gap-4">
              <AlertTriangle className="text-error w-8 h-8 flex-shrink-0" />
              <div>
                <div className="font-label-caps text-error text-sm mb-2">VERDICT: TAMPERED</div>
                <p className="text-sm text-on-surface mb-2">Calculated hash mismatch. Document has been modified since registration.</p>
                <p className="text-[10px] text-error italic">Integrity Check: FAILED</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
