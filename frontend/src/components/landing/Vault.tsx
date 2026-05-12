import { motion } from "motion/react";
import { Search, Plus, Eye } from "lucide-react";
import { Link } from "react-router-dom";

const documents = [
  {
    name: "University_Degree_2025.pdf",
    hash: "0x8f...4d22",
    date: "Oct 12, 2024",
    status: "CONFIRMED",
    statusColor: "text-green-400 bg-green-400/10 border-green-400/20",
  },
  {
    name: "Employment_Contract.docx",
    hash: "0x3a...9e10",
    date: "Sep 05, 2024",
    status: "CONFIRMED",
    statusColor: "text-green-400 bg-green-400/10 border-green-400/20",
  },
  {
    name: "Property_Deed_Final.pdf",
    hash: "0x21...556a",
    date: "Just now",
    status: "PENDING...",
    statusColor: "text-primary-container bg-primary-container/10 border-primary-container/20",
  },
];

export default function Vault() {
  return (
    <section id="dashboard" className="py-24 px-4 md:px-10 max-w-7xl mx-auto">
      <h2 className="font-h2 text-3xl text-center mb-16 uppercase tracking-widest text-on-surface">Your Vault</h2>
      <div className="glass rounded-[2rem] overflow-hidden p-8">
        <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
          <div className="flex items-center gap-4 w-full md:w-auto">
            <div className="relative w-full md:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-outline" />
              <input
                type="text"
                placeholder="Search documents..."
                className="w-full bg-white/5 border border-white/5 rounded-lg pl-10 pr-4 py-2 text-xs font-label-caps text-on-surface placeholder:text-outline focus:outline-none focus:border-primary-container/30"
              />
            </div>
            <Link to="/register" className="flex-shrink-0 bg-primary-container/10 text-primary-container px-4 py-2 rounded-lg text-xs font-label-caps hover:bg-primary-container/20 transition-colors flex items-center gap-2">
              <Plus className="w-3 h-3" /> New Auth
            </Link>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-green-400 animate-pulse"></div>
            <span className="text-[10px] font-label-caps text-outline uppercase">Network: Sepolia Testnet</span>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="text-[10px] font-label-caps text-outline border-b border-outline-variant/10">
                <th className="pb-4 font-semibold uppercase tracking-widest">Document Name</th>
                <th className="pb-4 font-semibold uppercase tracking-widest">Hash Fragment</th>
                <th className="pb-4 font-semibold uppercase tracking-widest">Timestamp</th>
                <th className="pb-4 font-semibold uppercase tracking-widest">Status</th>
                <th className="pb-4 font-semibold uppercase tracking-widest text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              {documents.map((doc, i) => (
                <motion.tr
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="border-b border-outline-variant/5 hover:bg-white/5 transition-colors group"
                >
                  <td className="py-6 font-body-md text-on-surface">{doc.name}</td>
                  <td className="py-6 font-code-sm text-outline">{doc.hash}</td>
                  <td className="py-6 text-on-surface-variant">{doc.date}</td>
                  <td className="py-6">
                    <span className={`px-2 py-1 text-[10px] rounded border ${doc.statusColor} font-label-caps`}>
                      {doc.status}
                    </span>
                  </td>
                  <td className="py-6 text-right">
                    <Eye className="w-5 h-5 text-outline cursor-pointer hover:text-white inline-block transition-colors" />
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
