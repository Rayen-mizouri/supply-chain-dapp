# SupplyChain DApp — TP Steps 9 and 10

## Files
- `index.html`: user interface
- `style.css`: styling
- `app.js`: MetaMask, Sepolia, Ethers.js interactions
- `contracts/SupplyChain.json`: ABI artifact for the supplied `SupplyChain.sol`

## Before running
1. Open `app.js`.
2. Replace `PASTE_YOUR_SEPOLIA_CONTRACT_ADDRESS_HERE` with the address of the contract deployed on Sepolia.
3. Ensure MetaMask is connected to Sepolia (chain ID `11155111`).
4. Start a local web server from this folder (for example, VS Code Live Server) and open `index.html`.

## Important
- This ABI was assembled from the exact Solidity source provided in the conversation. For submission, it is best to also export the compiler-generated ABI from Remix and compare/replace this artifact.
- The app uses the deployed Sepolia contract. It does not deploy a new contract.
- The connected account needs the appropriate on-chain role. The contract owner can assign roles.
- `recordStep` uses a zero document hash because the interface does not upload documents.
- Use test ETH only. Never enter a seed phrase or private key in this project.

## Role values
`0 = None`, `1 = Supplier`, `2 = Manufacturer`, `3 = Carrier`, `4 = Distributor`.

## Status values
`0 = Created`, `1 = Processed`, `2 = InTransit`, `3 = Delivered`.
