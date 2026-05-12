import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { ethers } from 'ethers';
import abi from '../abi/DocAuth.json';
import { CONTRACT_ADDRESS, SEPOLIA_CHAIN_ID, SEPOLIA_RPC } from '../utils/constants';

const Web3Context = createContext();

export const useWeb3 = () => useContext(Web3Context);

export const Web3Provider = ({ children }) => {
  const [account, setAccount] = useState(null);
  const [signer, setSigner] = useState(null);
  const [contract, setContract] = useState(null);
  const [chainId, setChainId] = useState(null);
  const [loading, setLoading] = useState(true);

  const connectWallet = useCallback(async () => {
    if (!window.ethereum) {
      alert("Please install MetaMask!");
      return;
    }

    try {
      const provider = new ethers.BrowserProvider(window.ethereum);
      const accounts = await provider.send("eth_requestAccounts", []);
      const currentSigner = await provider.getSigner();
      const network = await provider.getNetwork();
      
      setAccount(accounts[0]);
      setSigner(currentSigner);
      setChainId(network.chainId.toString());
      
      const docAuthContract = new ethers.Contract(CONTRACT_ADDRESS, abi, currentSigner);
      setContract(docAuthContract);
    } catch (error) {
      console.error("Connection failed:", error);
    }
  }, []);

  const disconnectWallet = () => {
    setAccount(null);
    setSigner(null);
    setContract(null);
  };

  const switchNetwork = async () => {
    try {
      await window.ethereum.request({
        method: 'wallet_switchEthereumChain',
        params: [{ chainId: SEPOLIA_CHAIN_ID }],
      });
    } catch (switchError) {
      if (switchError.code === 4902) {
        try {
          await window.ethereum.request({
            method: 'wallet_addEthereumChain',
            params: [
              {
                chainId: SEPOLIA_CHAIN_ID,
                chainName: 'Sepolia Test Network',
                nativeCurrency: { name: 'Sepolia ETH', symbol: 'ETH', decimals: 18 },
                rpcUrls: [SEPOLIA_RPC],
                blockExplorerUrls: ['https://sepolia.etherscan.io'],
              },
            ],
          });
        } catch (addError) {
          console.error(addError);
        }
      }
    }
  };

  useEffect(() => {
    if (window.ethereum) {
      window.ethereum.on('accountsChanged', (accounts) => {
        if (accounts.length > 0) setAccount(accounts[0]);
        else disconnectWallet();
      });

      window.ethereum.on('chainChanged', () => {
        window.location.reload();
      });
    }
    setLoading(false);
  }, []);

  const value = {
    account,
    signer,
    contract,
    chainId,
    loading,
    isCorrectNetwork: chainId === BigInt(SEPOLIA_CHAIN_ID).toString(),
    connectWallet,
    disconnectWallet,
    switchNetwork
  };

  return <Web3Context.Provider value={value}>{children}</Web3Context.Provider>;
};
