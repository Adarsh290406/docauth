import React from 'react';
import LandingNavbar from './landing/LandingNavbar';
import Hero from './landing/Hero';
import ProtocolPipeline from './landing/ProtocolPipeline';
import FeaturesShowcase from './landing/FeaturesShowcase';
import VerificationEngine from './landing/VerificationEngine';
import SmartContractPreview from './landing/SmartContractPreview';
import Vault from './landing/Vault';
import PulseFeed from './landing/PulseFeed';
import TrustPillars from './landing/TrustPillars';
import LandingFooter from './landing/LandingFooter';

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <LandingNavbar />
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
      <LandingFooter />
    </div>
  );
};

export default LandingPage;
