# Web3 AI Social Platform

A decentralized social media application with AI-powered features (Summarization, Sentiment Analysis, Spam Detection).
Built with Solidity, Python (FastAPI), and React.

## Features
- **Decentralized Storage**: Post content is stored on IPFS (mocked for dev), with content hashes stored on Ethereum.
- **AI Integration**: Automatically analyzes posts for sentiment and generates summaries.
- **Wallet Auth**: Login with MetaMask/WalletConnect.
- **Clean Architecture**: Separation of concerns between Blockchain, Backend, and Frontend.

## Tech Stack
- **Smart Contracts**: Solidity, Hardhat
- **Backend**: Python, FastAPI, SQLAlchemy, LangChain
- **Frontend**: React, Vite, TailwindCSS, Wagmi/Viem
- **Database**: PostgreSQL (via Docker)
- **AI**: Local LLM / Mock implementation

## Prerequisites
- Node.js & npm
- Python 3.10+
- Docker & Docker Compose
- MetaMask Extension

## Quick Start

1. **Clone & Setup**
   ```bash
   git clone <repo>
   cd web3_ai_social
   ```

2. **Run Everything (Dev Mode)**
   We have provided a helper script to start Backend, Local Blockchain, and Frontend.
   ```bash
   chmod +x run_dev.sh
   ./run_dev.sh
   ```

## Manual Setup

### 1. Smart Contracts
```bash
cd contracts
npm install
npx hardhat node
# In a new terminal
npx hardhat run scripts/deploy.js --network localhost
```

### 2. Backend
```bash
cd backend
pip install -r requirements.txt
uvicorn app.main:app --reload
```
API Docs: http://localhost:8000/docs

### 3. Frontend
```bash
cd frontend
npm install
npm run dev
```
App: http://localhost:5173

## Architecture
- **Smart Contracts**: `SocialPlatform.sol` stores `contentHash` and emits events.
- **Backend**: Listens for events (or API triggers), fetches content from IPFS, runs AI analysis, and indexes data in Postgres.
- **Frontend**: Connects to wallet, uploads content to Backend (IPFS), and submits transaction to Blockchain.

## AI Features
The backend includes a modular `AIService`. Currently configured to use mock responses for development speed. To use real OpenAI/LLM, update `backend/app/services/ai_service.py` with your API keys.
