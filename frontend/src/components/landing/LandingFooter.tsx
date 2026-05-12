import { Globe, Terminal, Users } from "lucide-react";

export default function LandingFooter() {
  const sections = [
    {
      title: "Platform",
      links: ["Explorer", "API Docs", "Verification Widget", "Fees"],
    },
    {
      title: "Company",
      links: ["About Us", "Status", "Privacy Policy", "Contact"],
    },
  ];

  return (
    <footer className="bg-background border-t border-outline-variant/10 py-16 px-4 md:px-10 mt-24">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        <div className="col-span-1 md:col-span-2">
          <div className="flex items-center gap-2 mb-6">
            <span className="w-2.5 h-2.5 rounded-full bg-primary-container shadow-[0_0_8px_#00d4ff]"></span>
            <span className="font-h2 text-on-surface text-2xl tracking-tighter">DocAuth</span>
          </div>
          <p className="text-on-surface-variant text-sm max-w-xs mb-8 leading-relaxed">
            Revolutionizing document integrity through decentralized cryptographic anchoring on the Ethereum blockchain.
          </p>
          <div className="flex gap-6">
            <Globe className="w-5 h-5 text-outline hover:text-white transition-colors cursor-pointer" />
            <Terminal className="w-5 h-5 text-outline hover:text-white transition-colors cursor-pointer" />
            <Users className="w-5 h-5 text-outline hover:text-white transition-colors cursor-pointer" />
          </div>
        </div>

        {sections.map((section) => (
          <div key={section.title}>
            <h6 className="font-label-caps text-xs text-white mb-6 tracking-widest uppercase">{section.title}</h6>
            <ul className="space-y-4 text-sm text-on-surface-variant">
              {section.links.map((link) => (
                <li key={link}>
                  <a href="#" className="hover:text-primary transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center pt-8 border-t border-outline-variant/5 text-[10px] font-label-caps text-outline tracking-widest gap-4">
        <div>© 2026 DOCAUTH PROTOCOL. ALL RIGHTS RESERVED.</div>
        <div className="text-primary-container font-semibold">BUILT FOR BGI HACKATHON 2026</div>
      </div>
    </footer>
  );
}
