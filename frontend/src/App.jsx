import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { Web3Provider } from './context/Web3Context';
import { VaultProvider } from './context/VaultContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import LandingPage from './components/LandingPage';
import RegisterDoc from './components/RegisterDoc';
import VerifyDoc from './components/VerifyDoc';
import BatchVerify from './components/BatchVerify';
import Dashboard from './components/Dashboard';
import CreateVault from './components/CreateVault';
import MyVault from './components/MyVault';
import ShareVault from './components/ShareVault';
import PublicVault from './components/PublicVault';

function AppContent() {
  const location = useLocation();
  const isLandingPage = location.pathname === '/';

  return (
    <div className="min-h-screen flex flex-col">
      <Toaster 
        position="bottom-right"
        toastOptions={{
          style: {
            background: '#0f172a',
            color: '#f8fafc',
            border: '1px solid rgba(255,255,255,0.1)',
            backdropFilter: 'blur(10px)',
          },
        }}
      />
      {!isLandingPage && <Navbar />}
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/register" element={<RegisterDoc />} />
          <Route path="/verify" element={<VerifyDoc />} />
          <Route path="/batch-verify" element={<BatchVerify />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/create-vault" element={<CreateVault />} />
          <Route path="/vault" element={<MyVault />} />
          <Route path="/share-vault" element={<ShareVault />} />
          <Route path="/vault/public/:address" element={<PublicVault />} />
        </Routes>
      </main>
      {!isLandingPage && <Footer />}
    </div>
  );
}

function App() {
  return (
    <Router>
      <Web3Provider>
        <VaultProvider>
          <AppContent />
        </VaultProvider>
      </Web3Provider>
    </Router>
  );
}

export default App;
