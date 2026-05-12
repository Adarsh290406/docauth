const hre = require("hardhat");

async function main() {
  console.log("Deploying IdentityVault contract to Sepolia...");

  const IdentityVault = await hre.ethers.getContractFactory("IdentityVault");
  const vault = await IdentityVault.deploy();

  await vault.waitForDeployment();

  const address = await vault.getAddress();
  console.log(`\n✅ IdentityVault deployed to: ${address}`);
  console.log(`\n📋 Next step: Update VAULT_CONTRACT_ADDRESS in frontend/src/utils/constants.js`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
