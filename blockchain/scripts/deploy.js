const hre = require("hardhat");

async function main() {
  console.log("Deploying DocAuth contract to Sepolia...");

  const DocAuth = await hre.ethers.getContractFactory("DocAuth");
  const docAuth = await DocAuth.deploy();

  await docAuth.waitForDeployment();

  const address = await docAuth.getAddress();
  console.log(`\n✅ DocAuth deployed to: ${address}`);
  console.log(`\n📋 Next step: Update CONTRACT_ADDRESS in frontend/src/utils/constants.js`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
