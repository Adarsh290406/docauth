/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ProtocolPipeline from "./components/ProtocolPipeline";
import FeaturesShowcase from "./components/FeaturesShowcase";
import VerificationEngine from "./components/VerificationEngine";
import SmartContractPreview from "./components/SmartContractPreview";
import Vault from "./components/Vault";
import PulseFeed from "./components/PulseFeed";
import TrustPillars from "./components/TrustPillars";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <ProtocolPipeline />
        <FeaturesShowcase />
        <VerificationEngine />
        <SmartContractPreview />
        <Vault />
        <PulseFeed />
        <TrustPillars />
      </main>
      <Footer />
    </div>
  );
}
