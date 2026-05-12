// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

/**
 * @title IdentityVault
 * @dev Personal document vault with PAN-based identity and public/private sharing.
 * Built for BGI Hackathon 2026 — IT1P2.
 */
contract IdentityVault {
    struct VaultDocument {
        bytes32 docHash;
        string docName;
        string docType;
        bool isPublic;
        uint256 timestamp;
    }

    struct Vault {
        bytes32 panHash;
        bool exists;
        uint256 createdAt;
        VaultDocument[] documents;
    }

    // wallet address => Vault
    mapping(address => Vault) private vaults;

    // panHash => wallet address (enforce one PAN = one vault)
    mapping(bytes32 => address) private panToAddress;

    // Track all vault addresses for stats
    uint256 public totalVaults;
    uint256 public totalVaultDocuments;

    event VaultCreated(address indexed owner, bytes32 panHash, uint256 timestamp);
    event DocumentAdded(address indexed owner, bytes32 docHash, string docName, bool isPublic, uint256 timestamp);
    event VisibilityChanged(address indexed owner, uint256 index, bool isPublic, uint256 timestamp);

    modifier onlyVaultOwner() {
        require(vaults[msg.sender].exists, "Vault does not exist");
        _;
    }

    /**
     * @dev Creates a new identity vault. One PAN hash = one vault, enforced on-chain.
     * @param _panHash SHA-256 hash of PAN+password, passed as bytes32.
     */
    function createVault(bytes32 _panHash) external {
        require(!vaults[msg.sender].exists, "Vault already exists for this wallet");
        require(_panHash != bytes32(0), "Invalid PAN hash");
        require(panToAddress[_panHash] == address(0), "This PAN is already linked to another wallet");

        vaults[msg.sender].panHash = _panHash;
        vaults[msg.sender].exists = true;
        vaults[msg.sender].createdAt = block.timestamp;

        panToAddress[_panHash] = msg.sender;
        totalVaults++;

        emit VaultCreated(msg.sender, _panHash, block.timestamp);
    }

    /**
     * @dev Adds a document to the caller's vault.
     */
    function addDocument(
        bytes32 _docHash,
        string calldata _docName,
        string calldata _docType,
        bool _isPublic
    ) external onlyVaultOwner {
        require(_docHash != bytes32(0), "Invalid document hash");

        vaults[msg.sender].documents.push(VaultDocument({
            docHash: _docHash,
            docName: _docName,
            docType: _docType,
            isPublic: _isPublic,
            timestamp: block.timestamp
        }));

        totalVaultDocuments++;

        emit DocumentAdded(msg.sender, _docHash, _docName, _isPublic, block.timestamp);
    }

    /**
     * @dev Returns all documents belonging to the caller.
     */
    function getMyDocuments() external view onlyVaultOwner returns (VaultDocument[] memory) {
        return vaults[msg.sender].documents;
    }

    /**
     * @dev Returns only public documents for any wallet address (used by QR viewer).
     */
    function getPublicDocuments(address _owner) external view returns (VaultDocument[] memory) {
        require(vaults[_owner].exists, "Vault does not exist");

        uint256 pubCount = 0;
        VaultDocument[] storage docs = vaults[_owner].documents;

        for (uint256 i = 0; i < docs.length; i++) {
            if (docs[i].isPublic) pubCount++;
        }

        VaultDocument[] memory publicDocs = new VaultDocument[](pubCount);
        uint256 idx = 0;
        for (uint256 i = 0; i < docs.length; i++) {
            if (docs[i].isPublic) {
                publicDocs[idx] = docs[i];
                idx++;
            }
        }

        return publicDocs;
    }

    /**
     * @dev Toggles public/private visibility of a document by index.
     */
    function setVisibility(uint256 _index, bool _isPublic) external onlyVaultOwner {
        require(_index < vaults[msg.sender].documents.length, "Document index out of range");
        vaults[msg.sender].documents[_index].isPublic = _isPublic;

        emit VisibilityChanged(msg.sender, _index, _isPublic, block.timestamp);
    }

    /**
     * @dev Checks if a wallet address has an active vault.
     */
    function hasVault(address _addr) external view returns (bool) {
        return vaults[_addr].exists;
    }

    /**
     * @dev Returns vault creation timestamp (for public profile display).
     */
    function getVaultInfo(address _addr) external view returns (bool exists, uint256 createdAt, uint256 docCount) {
        Vault storage v = vaults[_addr];
        return (v.exists, v.createdAt, v.documents.length);
    }
}
