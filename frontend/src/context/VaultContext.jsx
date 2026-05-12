import React, { createContext, useContext, useState, useEffect } from 'react';
import { ethers } from 'ethers';
import { useWeb3 } from './Web3Context';
import vaultAbi from '../abi/IdentityVault.json';
import { VAULT_CONTRACT_ADDRESS } from '../utils/constants';

const VaultContext = createContext();

export const useVault = () => useContext(VaultContext);

export const VaultProvider = ({ children }) => {
  const { signer, account } = useWeb3();
  const [vaultContract, setVaultContract] = useState(null);
  const [hasVault, setHasVault] = useState(false);
  const [vaultLoading, setVaultLoading] = useState(true);

  useEffect(() => {
    const init = async () => {
      if (!signer || !account) {
        setVaultContract(null);
        setHasVault(false);
        setVaultLoading(false);
        return;
      }

      setVaultLoading(true);
      try {
        const contract = new ethers.Contract(VAULT_CONTRACT_ADDRESS, vaultAbi, signer);
        setVaultContract(contract);

        const exists = await contract.hasVault(account);
        setHasVault(exists);
      } catch (err) {
        console.error('VaultContext init error:', err);
      } finally {
        setVaultLoading(false);
      }
    };

    init();
  }, [signer, account]);

  const refreshVaultStatus = async () => {
    if (!vaultContract || !account) return;
    try {
      const exists = await vaultContract.hasVault(account);
      setHasVault(exists);
      return exists;
    } catch (err) {
      console.error('Vault status refresh error:', err);
    }
  };

  const value = {
    vaultContract,
    hasVault,
    vaultLoading,
    refreshVaultStatus,
  };

  return <VaultContext.Provider value={value}>{children}</VaultContext.Provider>;
};
