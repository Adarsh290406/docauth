const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("DocAuth", function () {
  let docAuth;
  let owner;
  let addr1;
  let addr2;

  beforeEach(async function () {
    [owner, addr1, addr2] = await ethers.getSigners();
    const DocAuth = await ethers.getContractFactory("DocAuth");
    docAuth = await DocAuth.deploy();
  });

  describe("Registration", function () {
    it("Should register a document", async function () {
      const hash = ethers.keccak256(ethers.toUtf8Bytes("document1"));
      await docAuth.registerDocument(hash, "test.pdf", "application/pdf", 1024);

      const doc = await docAuth.getDocumentDetails(hash);
      expect(doc.hash).to.equal(hash);
      expect(doc.owner).to.equal(owner.address);
      expect(doc.fileName).to.equal("test.pdf");
      expect(doc.exists).to.be.true;
    });

    it("Should fail if document already registered", async function () {
      const hash = ethers.keccak256(ethers.toUtf8Bytes("document1"));
      await docAuth.registerDocument(hash, "test.pdf", "application/pdf", 1024);
      await expect(
        docAuth.registerDocument(hash, "test2.pdf", "application/pdf", 2048)
      ).to.be.revertedWith("Document already registered");
    });
  });

  describe("Verification", function () {
    it("Should verify a registered document", async function () {
      const hash = ethers.keccak256(ethers.toUtf8Bytes("document1"));
      await docAuth.registerDocument(hash, "test.pdf", "application/pdf", 1024);

      const [exists, ownerAddress, , fileName] = await docAuth.verifyDocument(hash);
      expect(exists).to.be.true;
      expect(ownerAddress).to.equal(owner.address);
      expect(fileName).to.equal("test.pdf");
    });

    it("Should return false for unregistered document", async function () {
      const hash = ethers.keccak256(ethers.toUtf8Bytes("unregistered"));
      const [exists] = await docAuth.verifyDocument(hash);
      expect(exists).to.be.false;
    });
  });

  describe("Batch Operations", function () {
    it("Should register a batch of documents", async function () {
      const hashes = [
        ethers.keccak256(ethers.toUtf8Bytes("doc1")),
        ethers.keccak256(ethers.toUtf8Bytes("doc2"))
      ];
      const names = ["file1.pdf", "file2.pdf"];
      const types = ["application/pdf", "application/pdf"];
      const sizes = [1000, 2000];

      await docAuth.registerBatch(hashes, names, types, sizes);

      const results = await docAuth.verifyBatch(hashes);
      expect(results[0]).to.be.true;
      expect(results[1]).to.be.true;
    });

    it("Should fail if batch size too large", async function () {
      // 21 identical hashes to trigger the batch limit guard
      const hashes = Array.from({ length: 21 }, (_, i) =>
        ethers.keccak256(ethers.toUtf8Bytes(`toolarge_${i}`))
      );
      const names = Array(21).fill("test.pdf");
      const types = Array(21).fill("application/pdf");
      const sizes = Array(21).fill(100);

      await expect(
        docAuth.registerBatch(hashes, names, types, sizes)
      ).to.be.revertedWith("Batch size too large (max 20)");
    });
  });

  describe("Management", function () {
    it("Should revoke a document", async function () {
      const hash = ethers.keccak256(ethers.toUtf8Bytes("torevoke"));
      await docAuth.registerDocument(hash, "test.pdf", "application/pdf", 1024);
      await docAuth.revokeDocument(hash);

      const [, , , , , , revoked] = await docAuth.verifyDocument(hash);
      expect(revoked).to.be.true;
    });

    it("Should transfer ownership", async function () {
      const hash = ethers.keccak256(ethers.toUtf8Bytes("totransfer"));
      await docAuth.registerDocument(hash, "test.pdf", "application/pdf", 1024);
      await docAuth.transferOwnership(hash, addr1.address);

      const doc = await docAuth.getDocumentDetails(hash);
      expect(doc.owner).to.equal(addr1.address);
    });
  });
});
