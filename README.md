# ⛓️ VoteChain — Decentralized Blockchain Voting App

> A simplified, trustless e-voting application powered by Ethereum smart contracts. No database. No central authority. Every vote is a cryptographically signed, immutable transaction on the blockchain.

---

## 📸 Overview

VoteChain is a Web3 voting application that eliminates the need for a central authority to manage elections. Votes are recorded directly on a local Ethereum blockchain via a Solidity smart contract, ensuring transparency and tamper-proof results.

---

## 🧰 Tech Stack

| Layer | Technology | Purpose |
|-------|-----------|---------|
| Smart Contract | Solidity ^0.8.0 | Core voting logic, phase management |
| Blockchain | Ganache | Local Ethereum blockchain for development |
| Deployment | Truffle | Smart contract compilation & migration |
| Backend | Node.js + Express.js | Serves frontend & exposes contract ABI |
| Frontend | HTML, CSS, JavaScript | Minimal UI for voting & admin |
| Web3 | Web3.js v1.8.2 | Browser ↔ Blockchain communication |
| Wallet | MetaMask | Transaction signing & account management |

---

## 🏗️ Project Structure

```
VotingChainApp/
├── contracts/
│   ├── Contest.sol          # Core voting smart contract
│   └── Migrations.sol       # Truffle migration contract
├── migrations/
│   ├── 1_initial_migration.js
│   └── 2_deploy_contracts.js
├── public/
│   ├── home.html            # Landing page
│   ├── voting.html          # Voter interface
│   ├── add-data.html        # Admin panel
│   └── app-vote.js          # Web3 frontend logic
├── build/                   # Auto-generated after compile (gitignored)
├── node_modules/            # Dependencies (gitignored)
├── app.js                   # Express server
├── truffle-config.js        # Truffle network configuration
├── package.json
└── .gitignore
```

---

## ⚙️ Smart Contract — `Contest.sol`

The heart of the application. Manages the entire election lifecycle.

### Phases
| Phase | Value | Description |
|-------|-------|-------------|
| `Reg` | 0 | Admin adds contestants & registers voters |
| `Voting` | 1 | Registered voters can cast their vote |
| `Done` | 2 | Election closed, results visible |

### Key Functions
| Function | Access | Description |
|----------|--------|-------------|
| `addContestant(name)` | Admin only | Add a candidate during Reg phase |
| `voterRegisteration(address)` | Admin only | Register a voter's wallet address |
| `changePhase(phase)` | Admin only | Advance election to next phase |
| `vote(contestantId)` | Registered voters | Cast a vote during Voting phase |
| `getContestant(id)` | Public | Get contestant name and vote count |

### Security Rules
- Only the **deployer wallet** is admin
- Voters can only vote **once**
- Phases can only move **forward** (Reg → Voting → Done)
- Voting is **gated** — unregistered addresses cannot vote

---

## 🚀 Getting Started

### Prerequisites

Install the following before proceeding:

| Tool | Download | Version |
|------|----------|---------|
| Node.js | https://nodejs.org | v18 or lower recommended |
| Ganache GUI | https://trufflesuite.com/ganache | Latest |
| MetaMask | https://metamask.io | Browser extension |
| Truffle | `npm install -g truffle` | v5.x |

---

### Step 1 — Clone the Repository

```bash
git clone https://github.com/RUCHITVAZE/VotingChainApp.git
cd VotingChainApp
```

### Step 2 — Install Dependencies

```bash
npm install
```

### Step 3 — Start Ganache

1. Open **Ganache GUI**
2. Click **Quickstart** (Ethereum)
3. Confirm it's running on port **7545**
4. Note the 10 pre-funded test accounts

### Step 4 — Compile & Deploy the Smart Contract

```bash
truffle compile
truffle migrate --network development --reset
```

After successful deployment you will see:
```
Deploying 'Contest'
> contract address: 0x7343466BA2e01AA3a8e90FD6b853ebBaf4372dF2
> Total cost: 0.003 ETH  ← This is fake test ETH, not real money
```

### Step 5 — Start the Server

```bash
node app.js
```

Open your browser at **http://localhost:3000**

---

### Step 6 — MetaMask Setup

1. Open MetaMask → **Add a network manually**:

| Field | Value |
|-------|-------|
| Network Name | Ganache |
| RPC URL | `http://127.0.0.1:7545` |
| Chain ID | `1337` |
| Currency Symbol | ETH |

2. **Import Account[0]** from Ganache (copy private key) → this is your **Admin**
3. **Import Account[1]** from Ganache → this is your **Voter**

---

## 🗳️ How to Run a Demo Election

| Step | Page | Action | MetaMask Account |
|------|------|--------|-----------------|
| 1 | `/add-data.html` | Add contestants (e.g. Alice, Bob) | Account[0] — Admin |
| 2 | `/add-data.html` | Click "Register My Address" | Account[0] |
| 3 | `/add-data.html` | Enter Account[1] address → Register | Account[0] |
| 4 | `/add-data.html` | Click "→ Voting Phase" | Account[0] |
| 5 | `/voting.html` | Cast your vote | Account[1] — Voter |
| 6 | `/add-data.html` | Click "→ Done Phase" | Account[0] |
| 7 | `/voting.html` | View final results | Any |

---

## 📡 API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/` | GET | Serves home.html |
| `/contract` | GET | Returns contract ABI + deployed address |
| `/voting.html` | GET | Voter interface |
| `/add-data.html` | GET | Admin panel |

---

## 💡 Methodology

### Why Blockchain for Voting?

Traditional voting systems rely on a central authority to count and store votes — creating a single point of failure and trust. VoteChain replaces this with a smart contract that:

- **Executes automatically** based on rules written in code
- **Stores votes immutably** — once cast, a vote cannot be altered
- **Is fully transparent** — anyone can read the contract state
- **Requires no trust** in any single party

### Development Approach

1. **Contract First** — The smart contract defines all business logic. The frontend is just a UI layer on top.
2. **No Database** — All state (contestants, votes, phases) lives on the blockchain.
3. **No Authentication** — Identity is handled by MetaMask wallet addresses. No username/password needed.
4. **Minimal Backend** — Express only serves static files and exposes the contract ABI. It has no access to votes.

---

## ⚠️ Important Notes

- **This is a development/demo app** — deployed on a local Ganache blockchain
- **No real ETH is used** — Ganache provides fake test ETH
- **Ganache resets on close** — redeploy with `truffle migrate --reset` after restarting Ganache
- **MetaMask must be on the Ganache network** — not Ethereum Mainnet

---

## 🔮 Future Improvements

- [ ] Deploy to Sepolia public testnet (shareable with anyone)
- [ ] Show winner announcement on Done phase
- [ ] Vote receipt with transaction hash
- [ ] Candidate profile images
- [ ] Mobile responsive design
- [ ] Event-driven UI updates using Web3 event listeners
- [ ] Multi-election support

---

## 👤 Author

**Ruchit Vaze**
GitHub: [@RUCHITVAZE](https://github.com/RUCHITVAZE)

---

## 📄 License

MIT License — free to use, modify and distribute.