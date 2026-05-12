# DocAuth — Complete Setup Guide

> Decentralized Document Authentication System | BGI Hackathon 2026

---

## 📋 Table of Contents

1. [Prerequisites](#1-prerequisites)
2. [MetaMask Wallet Setup](#2-metamask-wallet-setup)
3. [Get Sepolia Test ETH (Free)](#3-get-sepolia-test-eth-free)
4. [Clone & Install the Project](#4-clone--install-the-project)
5. [Blockchain Setup & Deployment](#5-blockchain-setup--deployment)
6. [Frontend Setup](#6-frontend-setup)
7. [Running the App Locally](#7-running-the-app-locally)
8. [Using the App](#8-using-the-app)
9. [Deploying to Vercel (Live URL)](#9-deploying-to-vercel-live-url)
10. [Troubleshooting](#10-troubleshooting)

---

## 1. Prerequisites

Before starting, install the following on your system:

### Node.js
- Download from: **https://nodejs.org**
- Install the **LTS version** (e.g., 22.x)
- Verify installation:
  ```bash
  node --version   # Should show v22.x.x
  npm --version    # Should show 10.x.x
  ```

### Git
- Download from: **https://git-scm.com/downloads**
- Verify installation:
  ```bash
  git --version
  ```

### A Code Editor (optional)
- **VS Code**: https://code.visualstudio.com

---

## 2. MetaMask Wallet Setup

MetaMask is a browser extension wallet used to interact with the Ethereum blockchain.

### Step 1 — Install MetaMask
- Go to: **https://metamask.io/download/**
- Click **"Install MetaMask for Chrome"** (or your browser)
- It will open the Chrome Web Store — click **"Add to Chrome"**

### Step 2 — Create a New Wallet
1. Click the MetaMask fox icon in your browser extensions
2. Click **"Create a new wallet"**
3. Create a strong **password** (for local access)
4. **Write down your Secret Recovery Phrase** (12 words) — store it safely offline. This is your master key — never share it!
5. Confirm the phrase and click **"Done"**

### Step 3 — Add Sepolia Test Network
By default MetaMask may not show test networks. Enable them:

1. Click the network dropdown at the top (it says "Ethereum Mainnet")
2. Click **"Add a network"** → **"Add a network manually"** OR just toggle **"Show test networks"** in Settings
3. If adding manually:
   | Field | Value |
   |-------|-------|
   | Network Name | `Sepolia Test Network` |
   | RPC URL | `https://ethereum-sepolia-rpc.publicnode.com` |
   | Chain ID | `11155111` |
   | Currency Symbol | `ETH` |
   | Block Explorer | `https://sepolia.etherscan.io` |
4. Click **"Save"**

### Step 4 — Switch to Sepolia
- Click the network dropdown
- Select **"Sepolia Test Network"**
- Your balance will show `0 ETH` — that's fine, we'll fix this next

### Step 5 — Export Your Private Key (for contract deployment only)
> ⚠️ **NEVER share your private key with anyone. Only use it in your local `.env` file.**

1. Click the three dots (⋮) next to your account name
2. Click **"Account details"**
3. Click **"Show private key"**
4. Enter your MetaMask password
5. Copy the 64-character hex string (starts without `0x`)
6. Save it somewhere safe — you'll need it in Step 5

---

## 3. Get Sepolia Test ETH (Free)

You need test ETH to pay for gas fees when deploying and registering documents.

### Option 1 — Google Cloud Faucet (Recommended)
1. Go to: **https://cloud.google.com/application/web3/faucet/ethereum/sepolia**
2. Paste your MetaMask wallet address (click account name in MetaMask to copy it)
3. Click **"Request ETH"**
4. Wait ~1 minute → Check MetaMask for `0.1 ETH` balance

### Option 2 — Alchemy Faucet
1. Go to: **https://sepoliafaucet.com**
2. Create a free Alchemy account
3. Paste your wallet address and request ETH

### Option 3 — Infura Faucet
1. Go to: **https://www.infura.io/faucet/sepolia**
2. Sign in and request

> You only need ~0.01 ETH for deployment + a few transactions. One faucet request is more than enough.

---

## 4. Clone & Install the Project

### Clone the Repository
```bash
git clone https://github.com/Adarsh290406/docauth.git
cd docauth
```

---

## 5. Blockchain Setup & Deployment

### Step 1 — Install blockchain dependencies
```bash
cd blockchain
npm install
```

### Step 2 — Create your `.env` file
Create a file called `.env` inside the `blockchain/` folder:

```bash
# On Windows (PowerShell)
New-Item .env

# On Mac/Linux
touch .env
```

Open the `.env` file and add:
```
PRIVATE_KEY=your_64_character_private_key_here
```

> 📌 Paste your private key from MetaMask here (from Step 2, Step 5 above).
> Do NOT add `0x` prefix — just the 64 hex characters.

**Example:**
```
PRIVATE_KEY=4f3abc123def456789...  (64 characters)
```

### Step 3 — Compile the smart contract
```bash
npx hardhat compile
```
✅ You should see: `Compiled 1 Solidity file successfully`

### Step 4 — Run tests (optional but recommended)
```bash
npx hardhat test
```
✅ You should see: `8 passing`

### Step 5 — Deploy to Sepolia
```bash
npx hardhat run scripts/deploy.js --network sepolia
```

Wait ~30-60 seconds. You'll see:
```
Deploying DocAuth contract to Sepolia...
✅ DocAuth deployed to: 0xABCDEF1234567890...
```

**Copy the deployed contract address** — you'll need it in the next step.

### Step 6 — Verify on Etherscan (optional)
Go to: `https://sepolia.etherscan.io/address/YOUR_CONTRACT_ADDRESS`

You should see your contract with its functions listed.

---

## 6. Frontend Setup

### Step 1 — Install frontend dependencies
```bash
# From the project root
cd ../frontend
npm install
```

### Step 2 — Update the contract address
Open the file: `frontend/src/utils/constants.js`

Find this line:
```js
export const CONTRACT_ADDRESS = "0x...";
```

Replace `0x...` with the address you got from Step 5 of the blockchain setup.

**Example:**
```js
export const CONTRACT_ADDRESS = "0xD52c9Be8017570eB447Fd1a4D802A016239138E7";
```

> ⚠️ If you skip this step, the app will say "Registration failed" when you try to register a document.

---

## 7. Running the App Locally

### Start the frontend dev server
```bash
# Make sure you're in the frontend/ directory
cd frontend
npm run dev
```

You'll see:
```
VITE v5.x.x  ready in xxx ms

➜  Local:   http://localhost:5173/
```

Open **http://localhost:5173** in your browser.

---

## 8. Using the App

### Connect Your Wallet
1. Click **"Connect Wallet"** button in the top right navbar
2. MetaMask will pop up — click **"Connect"**
3. Your wallet address will appear in the navbar (e.g., `0x1234...abcd`)

> ⚠️ Make sure MetaMask is set to **Sepolia Test Network** before connecting.

### Register a Document
1. Go to **Register** page (click "Register" in navbar)
2. Drag and drop any file (PDF, image, Word doc, etc.) onto the upload area
3. The **SHA-256 hash** of your file will appear automatically
4. Click **"Register Securely"**
5. MetaMask popup appears → click **"Confirm"**
6. Wait 15–30 seconds for the transaction to be mined
7. ✅ Success toast appears: *"Document registered successfully!"*
8. Click **"Download Certificate"** to get a PDF proof

### Verify a Document
1. Go to **Single Verify** page
2. Upload the **same file** you registered
3. The app checks the blockchain instantly
4. ✅ Shows: Owner address, registration date, and file name
5. ❌ If not registered: Shows "Document not found"

### Batch Verify
1. Go to **Batch Verify** page
2. Upload **multiple files** at once
3. Each file gets a green ✅ (registered) or red ❌ (not found)

### Dashboard
1. Go to **Dashboard** page
2. Connects to the blockchain and shows **all documents you've registered**
3. Each entry shows: file name, hash, timestamp, and Etherscan link

---

## 9. Deploying to Vercel (Live URL)

### Step 1 — Push to GitHub
```bash
# From the project root
git init
git add .
git commit -m "feat: DocAuth setup"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git push -u origin main
```

### Step 2 — Deploy on Vercel
1. Go to: **https://vercel.com**
2. Sign up with GitHub
3. Click **"New Project"**
4. Import your repository
5. Set **Root Directory** → `frontend`
6. Click **"Deploy"**

Your live URL will be: `https://your-project-name.vercel.app`

---

## 10. Troubleshooting

### ❌ "Please connect your MetaMask wallet first"
- Click "Connect Wallet" in the navbar
- Make sure MetaMask extension is installed and unlocked

### ❌ "Please switch MetaMask to Sepolia Testnet"
- Open MetaMask → click the network dropdown → select **Sepolia Test Network**
- If Sepolia isn't visible: go to MetaMask Settings → Advanced → enable "Show test networks"

### ❌ "Registration failed" or "Contract not deployed"
- Make sure `CONTRACT_ADDRESS` in `frontend/src/utils/constants.js` is updated with your deployed address
- Make sure your MetaMask is on Sepolia (not Mainnet)
- Make sure you have Sepolia ETH in your wallet (get from faucet)

### ❌ "npm install" fails with ENOSPC (no space on disk)
- Free up disk space on C: drive
- Or move npm cache to another drive:
  ```bash
  npm config set cache "D:\npm-cache"
  ```

### ❌ Hardhat compile fails
- Make sure you're in the `blockchain/` directory
- Check Node.js version: `node --version` — must be v18 or v22 (even LTS)

### ❌ "Transaction rejected" in MetaMask
- You may not have enough Sepolia ETH — get more from the faucet
- Check if the contract address is correct in `constants.js`

### ❌ Page is blank after `npm run dev`
- Check browser console (F12) for errors
- React-icons import errors: make sure you're on the latest code from the repo

---

## 📁 Project Structure

```
docauth/
├── blockchain/              # Hardhat smart contract workspace
│   ├── contracts/
│   │   └── DocAuth.sol      # Main smart contract
│   ├── scripts/
│   │   └── deploy.js        # Deployment script
│   ├── test/
│   │   └── DocAuth.test.js  # 8 unit tests
│   ├── .env                 # Your private key (NEVER commit this!)
│   ├── hardhat.config.js    # Hardhat configuration
│   └── package.json
│
├── frontend/                # React + Vite frontend
│   ├── src/
│   │   ├── abi/
│   │   │   └── DocAuth.json     # Contract ABI
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── HeroSection.jsx
│   │   │   ├── RegisterDoc.jsx  # Document registration
│   │   │   ├── VerifyDoc.jsx    # Single verification
│   │   │   ├── BatchVerify.jsx  # Batch verification
│   │   │   ├── Dashboard.jsx    # User dashboard
│   │   │   └── Footer.jsx
│   │   ├── context/
│   │   │   └── Web3Context.jsx  # MetaMask + contract binding
│   │   ├── utils/
│   │   │   ├── constants.js     # CONTRACT_ADDRESS lives here
│   │   │   ├── hash.js          # SHA-256 browser hashing
│   │   │   ├── qrcode.js        # QR code generation
│   │   │   └── certificate.js   # PDF certificate generation
│   │   └── App.jsx
│   └── package.json
│
├── .gitignore
└── SETUP.md                 # This file
```

---

## 🔗 Live Links

| Resource | URL |
|----------|-----|
| 🌐 Live App | https://docauth.vercel.app |
| 💻 GitHub | https://github.com/Adarsh290406/docauth |
| 🔗 Smart Contract | https://sepolia.etherscan.io/address/0xD52c9Be8017570eB447Fd1a4D802A016239138E7 |
| 🦊 MetaMask | https://metamask.io/download/ |
| 💧 Sepolia Faucet | https://cloud.google.com/application/web3/faucet/ethereum/sepolia |

---

*Built for BGI Hackathon 2026 — Decentralized Document Authentication on Ethereum*
