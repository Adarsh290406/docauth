// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

/**
 * @title DocAuth
 * @dev Decentralized document authentication system for registration and verification of document hashes.
 * Built for BGI Hackathon.
 */
contract DocAuth {
    struct Document {
        bytes32 hash;
        address owner;
        uint256 timestamp;
        string fileName;
        string fileType;
        uint256 fileSize;
        bool exists;
        bool revoked;
    }

    // Mapping from document hash to Document details
    mapping(bytes32 => Document) private documents;
    
    // Mapping from user address to their list of document hashes
    mapping(address => bytes32[]) private userDocuments;

    uint256 public totalDocuments;

    event DocumentRegistered(bytes32 indexed docHash, address indexed owner, string fileName, uint256 timestamp);
    event DocumentRevoked(bytes32 indexed docHash, address indexed owner, uint256 timestamp);
    event OwnershipTransferred(bytes32 indexed docHash, address indexed previousOwner, address indexed newOwner);
    event BatchRegistered(address indexed owner, uint256 count, uint256 timestamp);

    modifier onlyDocOwner(bytes32 _docHash) {
        require(documents[_docHash].exists, "Document does not exist");
        require(documents[_docHash].owner == msg.sender, "Not the document owner");
        _;
    }

    /**
     * @dev Registers a new document hash.
     */
    function registerDocument(
        bytes32 _docHash,
        string memory _fileName,
        string memory _fileType,
        uint256 _fileSize
    ) public {
        require(!documents[_docHash].exists, "Document already registered");
        require(_docHash != bytes32(0), "Invalid document hash");

        documents[_docHash] = Document({
            hash: _docHash,
            owner: msg.sender,
            timestamp: block.timestamp,
            fileName: _fileName,
            fileType: _fileType,
            fileSize: _fileSize,
            exists: true,
            revoked: false
        });

        userDocuments[msg.sender].push(_docHash);
        totalDocuments++;

        emit DocumentRegistered(_docHash, msg.sender, _fileName, block.timestamp);
    }

    /**
     * @dev Registers multiple document hashes in a single transaction.
     */
    function registerBatch(
        bytes32[] memory _docHashes,
        string[] memory _fileNames,
        string[] memory _fileTypes,
        uint256[] memory _fileSizes
    ) public {
        uint256 count = _docHashes.length;
        require(count > 0, "Empty batch");
        require(count <= 20, "Batch size too large (max 20)");
        require(count == _fileNames.length && count == _fileTypes.length && count == _fileSizes.length, "Array lengths mismatch");

        for (uint256 i = 0; i < count; i++) {
            registerDocument(_docHashes[i], _fileNames[i], _fileTypes[i], _fileSizes[i]);
        }

        emit BatchRegistered(msg.sender, count, block.timestamp);
    }

    /**
     * @dev Verifies if a document hash exists and returns its details.
     */
    function verifyDocument(bytes32 _docHash) public view returns (
        bool exists,
        address owner,
        uint256 timestamp,
        string memory fileName,
        string memory fileType,
        uint256 fileSize,
        bool revoked
    ) {
        Document memory doc = documents[_docHash];
        return (doc.exists, doc.owner, doc.timestamp, doc.fileName, doc.fileType, doc.fileSize, doc.revoked);
    }

    /**
     * @dev Verifies multiple document hashes at once.
     */
    function verifyBatch(bytes32[] memory _docHashes) public view returns (bool[] memory results) {
        results = new bool[](_docHashes.length);
        for (uint256 i = 0; i < _docHashes.length; i++) {
            results[i] = documents[_docHashes[i]].exists && !documents[_docHashes[i]].revoked;
        }
        return results;
    }

    /**
     * @dev Revokes a document registration.
     */
    function revokeDocument(bytes32 _docHash) public onlyDocOwner(_docHash) {
        require(!documents[_docHash].revoked, "Document already revoked");
        documents[_docHash].revoked = true;
        emit DocumentRevoked(_docHash, msg.sender, block.timestamp);
    }

    /**
     * @dev Transfers ownership of a document to a new address.
     */
    function transferOwnership(bytes32 _docHash, address _newOwner) public onlyDocOwner(_docHash) {
        require(_newOwner != address(0), "Invalid new owner address");
        require(_newOwner != msg.sender, "Cannot transfer to yourself");

        address oldOwner = msg.sender;
        documents[_docHash].owner = _newOwner;

        // Add to new owner's list
        userDocuments[_newOwner].push(_docHash);

        // Removal from old owner's list is omitted for gas efficiency in this hackathon version,
        // but can be handled by filtering on the frontend based on the current owner in the Document struct.

        emit OwnershipTransferred(_docHash, oldOwner, _newOwner);
    }

    /**
     * @dev Returns all document hashes registered by the caller.
     */
    function getMyDocuments() public view returns (bytes32[] memory) {
        return userDocuments[msg.sender];
    }

    /**
     * @dev Returns details for a specific document.
     */
    function getDocumentDetails(bytes32 _docHash) public view returns (Document memory) {
        require(documents[_docHash].exists, "Document does not exist");
        return documents[_docHash];
    }
}
