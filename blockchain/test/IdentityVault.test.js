const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("IdentityVault", function () {
  let vault;
  let owner;
  let addr1;
  let addr2;

  beforeEach(async function () {
    [owner, addr1, addr2] = await ethers.getSigners();
    const IdentityVault = await ethers.getContractFactory("IdentityVault");
    vault = await IdentityVault.deploy();
  });

  describe("Vault Creation", function () {
    it("Should create a vault with PAN hash", async function () {
      const panHash = ethers.keccak256(ethers.toUtf8Bytes("ABCDE1234F_password123"));
      await vault.createVault(panHash);

      expect(await vault.hasVault(owner.address)).to.be.true;
      expect(await vault.totalVaults()).to.equal(1);
    });

    it("Should prevent duplicate vaults for same wallet", async function () {
      const panHash = ethers.keccak256(ethers.toUtf8Bytes("ABCDE1234F_password"));
      await vault.createVault(panHash);

      const panHash2 = ethers.keccak256(ethers.toUtf8Bytes("XYZAB5678G_password"));
      await expect(vault.createVault(panHash2))
        .to.be.revertedWith("Vault already exists for this wallet");
    });

    it("Should prevent same PAN hash for different wallets", async function () {
      const panHash = ethers.keccak256(ethers.toUtf8Bytes("ABCDE1234F_password"));
      await vault.createVault(panHash);

      await expect(vault.connect(addr1).createVault(panHash))
        .to.be.revertedWith("This PAN is already linked to another wallet");
    });

    it("Should reject zero hash", async function () {
      await expect(vault.createVault(ethers.ZeroHash))
        .to.be.revertedWith("Invalid PAN hash");
    });
  });

  describe("Document Management", function () {
    beforeEach(async function () {
      const panHash = ethers.keccak256(ethers.toUtf8Bytes("ABCDE1234F_pw"));
      await vault.createVault(panHash);
    });

    it("Should add a document", async function () {
      const docHash = ethers.keccak256(ethers.toUtf8Bytes("mydoc.pdf"));
      await vault.addDocument(docHash, "Aadhaar.pdf", "application/pdf", true);

      const docs = await vault.getMyDocuments();
      expect(docs.length).to.equal(1);
      expect(docs[0].docName).to.equal("Aadhaar.pdf");
      expect(docs[0].isPublic).to.be.true;
    });

    it("Should add multiple documents", async function () {
      const doc1 = ethers.keccak256(ethers.toUtf8Bytes("doc1"));
      const doc2 = ethers.keccak256(ethers.toUtf8Bytes("doc2"));

      await vault.addDocument(doc1, "Aadhaar.pdf", "application/pdf", true);
      await vault.addDocument(doc2, "PAN.pdf", "application/pdf", false);

      const docs = await vault.getMyDocuments();
      expect(docs.length).to.equal(2);
      expect(await vault.totalVaultDocuments()).to.equal(2);
    });

    it("Should toggle document visibility", async function () {
      const docHash = ethers.keccak256(ethers.toUtf8Bytes("mydoc.pdf"));
      await vault.addDocument(docHash, "Aadhaar.pdf", "application/pdf", true);

      await vault.setVisibility(0, false);
      const docs = await vault.getMyDocuments();
      expect(docs[0].isPublic).to.be.false;
    });

    it("Should reject out-of-range index for setVisibility", async function () {
      await expect(vault.setVisibility(0, true))
        .to.be.revertedWith("Document index out of range");
    });

    it("Should prevent non-vault owners from adding documents", async function () {
      const docHash = ethers.keccak256(ethers.toUtf8Bytes("doc"));
      await expect(vault.connect(addr1).addDocument(docHash, "x.pdf", "pdf", true))
        .to.be.revertedWith("Vault does not exist");
    });
  });

  describe("Public Document Access", function () {
    it("Should return only public documents", async function () {
      const panHash = ethers.keccak256(ethers.toUtf8Bytes("TEST_pan"));
      await vault.createVault(panHash);

      const doc1 = ethers.keccak256(ethers.toUtf8Bytes("doc1"));
      const doc2 = ethers.keccak256(ethers.toUtf8Bytes("doc2"));
      const doc3 = ethers.keccak256(ethers.toUtf8Bytes("doc3"));

      await vault.addDocument(doc1, "Public1.pdf", "pdf", true);
      await vault.addDocument(doc2, "Private.pdf", "pdf", false);
      await vault.addDocument(doc3, "Public2.pdf", "pdf", true);

      const publicDocs = await vault.getPublicDocuments(owner.address);
      expect(publicDocs.length).to.equal(2);
      expect(publicDocs[0].docName).to.equal("Public1.pdf");
      expect(publicDocs[1].docName).to.equal("Public2.pdf");
    });

    it("Should fail for non-existent vault", async function () {
      await expect(vault.getPublicDocuments(addr1.address))
        .to.be.revertedWith("Vault does not exist");
    });
  });

  describe("Vault Info", function () {
    it("Should return vault metadata", async function () {
      const panHash = ethers.keccak256(ethers.toUtf8Bytes("INFO_pan"));
      await vault.createVault(panHash);

      const [exists, , docCount] = await vault.getVaultInfo(owner.address);
      expect(exists).to.be.true;
      expect(docCount).to.equal(0);
    });

    it("Should return false for non-existent vault", async function () {
      const [exists] = await vault.getVaultInfo(addr2.address);
      expect(exists).to.be.false;
    });
  });
});
