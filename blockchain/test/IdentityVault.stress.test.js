const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("IdentityVault - BRUTAL STRESS TEST", function () {
  let vault;
  let owner;
  let addr1;
  let addr2;

  beforeEach(async function () {
    [owner, addr1, addr2] = await ethers.getSigners();
    const IdentityVault = await ethers.getContractFactory("IdentityVault");
    vault = await IdentityVault.deploy();
  });

  describe("Gas Limit & Array Growth Brutality", function () {
    it("Should handle adding and retrieving 150 documents (Gas Stress Test)", async function () {
      this.timeout(20000); // Give it time for 150 txs
      const panHash = ethers.keccak256(ethers.toUtf8Bytes("STRESS_PAN_1234"));
      await vault.createVault(panHash);

      // Add 150 documents
      for (let i = 0; i < 150; i++) {
        const dummyHash = ethers.keccak256(ethers.toUtf8Bytes(`doc_${i}`));
        await vault.addDocument(dummyHash, `Doc_${i}.pdf`, "pdf", i % 2 === 0); // Alternate public/private
      }

      const totalDocs = await vault.totalVaultDocuments();
      expect(totalDocs).to.equal(150);

      // Retrieve all documents and check gas
      const myDocs = await vault.getMyDocuments();
      expect(myDocs.length).to.equal(150);

      // Retrieve public documents (requires looping over 150 items twice in the contract)
      const publicDocs = await vault.getPublicDocuments(owner.address);
      expect(publicDocs.length).to.equal(75); // Half should be public
    });
  });

  describe("Concurrency / Cross-Vault Pollution Test", function () {
    it("Should isolate data tightly when multiple users spam documents simultaneously", async function () {
      const pan1 = ethers.keccak256(ethers.toUtf8Bytes("USER1_PAN"));
      const pan2 = ethers.keccak256(ethers.toUtf8Bytes("USER2_PAN"));

      await vault.connect(addr1).createVault(pan1);
      await vault.connect(addr2).createVault(pan2);

      // We'll fire off multiple promises at once to see if state bleeds
      const addPromises = [];
      for (let i = 0; i < 10; i++) {
        const h1 = ethers.keccak256(ethers.toUtf8Bytes(`u1_${i}`));
        const h2 = ethers.keccak256(ethers.toUtf8Bytes(`u2_${i}`));
        addPromises.push(vault.connect(addr1).addDocument(h1, `A_${i}`, "pdf", true));
        addPromises.push(vault.connect(addr2).addDocument(h2, `B_${i}`, "pdf", true));
      }
      
      await Promise.all(addPromises);

      const docs1 = await vault.connect(addr1).getMyDocuments();
      const docs2 = await vault.connect(addr2).getMyDocuments();

      expect(docs1.length).to.equal(10);
      expect(docs2.length).to.equal(10);
      expect(await vault.totalVaultDocuments()).to.equal(20);
    });
  });

  describe("Fuzzing Revert Conditions", function () {
    it("Should violently reject all wrong access patterns", async function () {
      const pan = ethers.keccak256(ethers.toUtf8Bytes("VICTIM_PAN"));
      await vault.connect(addr1).createVault(pan);

      const docHash = ethers.keccak256(ethers.toUtf8Bytes("SECRET_DOC"));
      await vault.connect(addr1).addDocument(docHash, "Secret.pdf", "pdf", false);

      // Attacker tries to make victim's doc public
      await expect(vault.connect(addr2).setVisibility(0, true)).to.be.revertedWith("Vault does not exist");
      
      // Attacker tries to add doc to victim's vault (fails because it adds to attacker's non-existent vault)
      await expect(vault.connect(addr2).addDocument(docHash, "Hack.pdf", "pdf", true)).to.be.revertedWith("Vault does not exist");

      // Attacker tries to create vault with same PAN
      await expect(vault.connect(addr2).createVault(pan)).to.be.revertedWith("This PAN is already linked to another wallet");

      // Owner tries to set visibility out of bounds
      await expect(vault.connect(addr1).setVisibility(999, true)).to.be.revertedWith("Document index out of range");
    });
  });
});
