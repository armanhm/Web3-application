#!/bin/bash

echo "Starting Web3 AI Social Platform..."

# 1. Start Backend & DB (Docker)
echo "Starting Backend & Database..."
docker-compose up -d

# 2. Start Local Blockchain
echo "Starting Local Blockchain..."
cd contracts
npx hardhat node > /dev/null 2>&1 &
HARDHAT_PID=$!
echo "Hardhat Node running (PID: $HARDHAT_PID)"

# Wait for node to start
sleep 5

# 3. Deploy Contracts
echo "Deploying Contracts..."
npx hardhat run scripts/deploy.js --network localhost

# 4. Start Frontend
echo "Starting Frontend..."
cd ../frontend
npm install
npm run dev

# Cleanup on exit
trap "kill $HARDHAT_PID; docker-compose down" EXIT
