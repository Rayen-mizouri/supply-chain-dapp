# SupplyChain DApp

\<p align="center">   \<strong>Blockchain-Based Supply Chain Traceability\</strong>   \<br />   A decentralized application for registering product batches and tracking their lifecycle on Ethereum. \</p>

\<p align="center">   \<img src="[https://img.shields.io/badge/Solidity-0.8.x-363636?logo=solidity](https://img.shields.io/badge/Solidity-0.8.x-363636?logo=solidity)" alt="Solidity" />   \<img src="[https://img.shields.io/badge/Hardhat-3-FFF100?logo=hardhat&logoColor=000](https://img.shields.io/badge/Hardhat-3-FFF100?logo=hardhat\&logoColor=000)" alt="Hardhat 3" />   \<img src="[https://img.shields.io/badge/Ethereum-Sepolia-627EEA?logo=ethereum&logoColor=white](https://img.shields.io/badge/Ethereum-Sepolia-627EEA?logo=ethereum\&logoColor=white)" alt="Ethereum Sepolia" />   \<img src="[https://img.shields.io/badge/Frontend-JavaScript-F7DF1E?logo=javascript&logoColor=222](https://img.shields.io/badge/Frontend-JavaScript-F7DF1E?logo=javascript\&logoColor=222)" alt="JavaScript" />   \<img src="[https://img.shields.io/badge/MetaMask-F6851B?style=flat&logo=metamask&logoColor=white](https://img.shields.io/badge/MetaMask-F6851B?style=flat\&logo=metamask\&logoColor=white)" alt="MetaMask" /> \</p>

## Overview

SupplyChain DApp is an educational blockchain application that demonstrates how Ethereum smart contracts can provide transparent and verifiable product traceability across a supply chain.

The application allows authorized participants to register a product batch, record each stage of its lifecycle, and consult its history. Role-based permissions and predefined status transitions are enforced by the Solidity smart contract.

The project combines a browser-based Web3 interface with a Hardhat development and testing environment.

## 📸 Application Screenshots

🌐 Web Application Interface

The browser-based interface allows supply chain participants to manage product batches, assign roles, and record lifecycle operations.

<p align="center"><img src="./docs/screenshots/web_interface1.png" width="90%" alt="Supply Chain DApp - Main Interface" /> </p>
<p align="center"><img src="./docs/screenshots/web_interface2.png" width="90%" alt="Supply Chain DApp - Supply Chain Management" />
</p>

⛓️ Blockchain Transaction Activity

Transactions are signed and confirmed through MetaMask before being submitted to the Ethereum Sepolia network.

<p align="center">   <img src="./docs/screenshots/transaction.png" width="90%" alt="MetaMask - Blockchain Transaction Activity" /> </p>

## Key Features

- **Product batch registration** — create a batch with its product name, quantity, unit, and origin.
- **Role-based access control** — manage Supplier, Manufacturer, Carrier, and Distributor permissions.
- **Lifecycle tracking** — record processing, transportation, and delivery operations.
- **Controlled state transitions** — reject operations that do not follow the expected lifecycle.
- **On-chain history** — retrieve batch information and its chronological traceability records.
- **MetaMask integration** — connect a wallet and authorize blockchain transactions.
- **Sepolia compatibility** — interact with a deployed contract on the Ethereum Sepolia test network.
- **Automated tests** — validate contract ownership, roles, lifecycle operations, access restrictions, and history.

## Supply Chain Workflow

```text
Supplier
   |
   | Create product batch
   v
Created
   |
   | Manufacturer records processing
   v
Processed
   |
   | Carrier records shipment
   v
In Transit
   |
   | Distributor confirms delivery
   v
Delivered
```

Every lifecycle operation is submitted to the smart contract. The contract checks the caller's role and the current batch status before accepting a state transition.

## Architecture

| Component               | Responsibility                                                                    |
| ----------------------- | --------------------------------------------------------------------------------- |
| Solidity smart contract | Stores batch data, participant roles, lifecycle status, and traceability history. |
| Ethereum network        | Executes the smart contract and records transactions.                             |
| MetaMask                | Connects the user's wallet and signs transactions.                                |
| Ethers.js               | Connects the frontend to the Ethereum provider and deployed contract.             |
| HTML, CSS, JavaScript   | Provides the browser-based application interface.                                 |
| Hardhat 3               | Supports contract development, compilation, and automated testing.                |
| Sepolia                 | Public Ethereum test network used for deployment and interaction.                 |

## Technology Stack

- **Blockchain:** Ethereum
- **Smart contract language:** Solidity
- **Development and testing:** Hardhat 3
- **Blockchain interaction:** Ethers.js
- **Wallet:** MetaMask
- **Frontend:** HTML5, CSS3, JavaScript
- **Test framework:** Mocha, Chai, and Hardhat Solidity tests
- **Public test network:** Sepolia

## Repository Structure

```text
supply-chain-dapp/
├── contracts/
│   └── SupplyChain.json          # Contract ABI used by the frontend
├── docs/
│   ├── screenshots/              # Project screenshots
│   ├── 14-industrial-architecture.md
│   ├── 15-limitations-and-precautions.md
│   ├── 16-official-resources.md
│   ├── 17-expected-final-result.md
│   └── 18-project-evaluation.md
├── supply-chain/
│   ├── contracts/
│   │   └── SupplyChain.sol       # Solidity smart contract
│   ├── test/
│   │   └── SupplyChain.ts        # Automated contract tests
│   ├── ignition/                 # Hardhat Ignition configuration
│   ├── hardhat.config.ts
│   ├── package.json
│   └── package-lock.json
├── index.html                    # Web application
├── style.css                     # Application styles
├── app.js                        # Wallet and contract interaction
└── README.md
```

## Getting Started

### Prerequisites

Before running the project, make sure you have:

- [Node.js](https://nodejs.org/) and npm installed.
- [MetaMask](https://metamask.io/) installed in your browser.
- A MetaMask account intended for development and testing.
- Access to the Ethereum Sepolia test network.
- A Sepolia contract deployment and its corresponding ABI.

### 1. Clone the repository

```bash
git clone https://github.com/Rayen-mizouri/supply-chain-dapp.git
cd supply-chain-dapp
```

### 2. Configure the deployed contract

Open `app.js` and verify the contract address configured in `CONTRACT_ADDRESS`:

```javascript
const CONTRACT_ADDRESS = "YOUR_SEPOLIA_CONTRACT_ADDRESS";
```

The repository currently contains a configured Sepolia address. Replace it only if you are using a different deployment.

The ABI is loaded by the frontend from:

```text
contracts/SupplyChain.json
```

Make sure this ABI corresponds to the deployed version of `SupplyChain.sol`.

### 3. Configure MetaMask

1. Open MetaMask.
2. Select the **Sepolia** network.
3. Make sure the selected account has Sepolia test ETH for transactions.
4. Connect the wallet through the application.

The frontend checks for Sepolia's chain ID: `11155111`.

### 4. Run the web application

Serve the repository root using a local web server. For example, with the VS Code Live Server extension:

1. Open the repository folder in Visual Studio Code.
2. Start Live Server from `index.html`.
3. Open the local application URL in your browser.
4. Select **Connect Wallet** and approve the MetaMask connection.

Opening the HTML file directly with a `file://` URL is not recommended because the application loads its ABI using `fetch()`.

## Smart Contract Roles

The contract uses the following role identifiers:

| Role ID | Role         | Permissions                          |
| ------: | ------------ | ------------------------------------ |
|       0 | None         | No assigned participant permissions. |
|       1 | Supplier     | Create product batches.              |
|       2 | Manufacturer | Record the processing stage.         |
|       3 | Carrier      | Record the transportation stage.     |
|       4 | Distributor  | Confirm delivery.                    |

The contract deployer is initialized as the owner and Supplier. Only the owner can assign participant roles.

## Batch Lifecycle

| Status ID | Status    | Authorized participant | Operation                  |
| --------: | --------- | ---------------------- | -------------------------- |
|         0 | Created   | Supplier               | Register a new batch.      |
|         1 | Processed | Manufacturer           | Record product processing. |
|         2 | InTransit | Carrier                | Record shipment.           |
|         3 | Delivered | Distributor            | Confirm delivery.          |

The contract enforces the expected order:

`Created → Processed → InTransit → Delivered`

Unauthorized calls and invalid transitions are reverted by the smart contract.

## Running the Tests

The Hardhat project is located in the `supply-chain/` directory.

```bash
cd supply-chain
npm install
npx hardhat test
```

The test suite covers:

1. Contract owner initialization.
2. Participant role assignment.
3. Supplier batch creation.
4. Manufacturer processing.
5. Carrier shipment recording.
6. Distributor delivery confirmation.
7. Rejection of unauthorized or invalid operations.
8. Batch history integrity and lifecycle order.

To run the Solidity and Mocha test suites separately:

```bash
npx hardhat test solidity
npx hardhat test mocha
```

## Documentation

The `docs/` directory contains the project's technical documentation:

| Document                                                              | Description                                                        |
| --------------------------------------------------------------------- | ------------------------------------------------------------------ |
| [Industrial Architecture](docs/14-industrial-architecture.md)         | Proposed architecture for an industrial-scale solution.            |
| [Limitations and Precautions](docs/15-limitations-and-precautions.md) | Current prototype limitations and deployment precautions.          |
| [Official Resources](docs/16-official-resources.md)                   | Official documentation and development resources.                  |
| [Expected Final Result](docs/17-expected-final-result.md)             | Expected capabilities and final workflow.                          |
| [Project Evaluation](docs/18-project-evaluation.md)                   | Evaluation indicators, test scenarios, and measurement procedures. |

## Important Security Notes

- This project is an educational prototype, not a production-certified supply chain platform.
- Use Sepolia test ETH and dedicated test accounts only.
- Never share or commit your wallet recovery phrase or private key.
- The frontend does not deploy the smart contract; it connects to an existing deployment.
- The current frontend submits a zero document hash because document upload is not implemented.
- Blockchain records are tamper-evident, but they do not independently prove that physical-world information is true.
- A production deployment would require a security audit, robust key management, operational monitoring, and appropriate off-chain data handling.

For more details, see [Limitations and Precautions](docs/15-limitations-and-precautions.md).

## Final Result

The project provides an educational prototype for blockchain-based supply chain traceability using Solidity and Ethereum.

The expected final capabilities of the prototype include:

- **Product batch creation:** register goods with their product information, quantity, unit, and origin.
- **Participant management:** assign roles to supply chain actors and enforce role-based permissions.
- **Lifecycle recording:** record product transformation, transportation, and delivery.
- **Transition validation:** prevent unauthorized operations and invalid lifecycle transitions.
- **Traceability history:** consult batch information and its recorded history on the blockchain.
- **Remix interaction:** compile, deploy, and interact with the smart contract through Remix.
- **Web3 interaction:** connect a browser-based interface to the contract using MetaMask and Ethers.js.
- **Sepolia preparation:** configure the application and contract for interaction with the Ethereum Sepolia test network.
- **Testing and evaluation:** organize automated tests and define indicators for evaluating the prototype.

Together, these capabilities demonstrate how smart contracts can provide a transparent and verifiable record of supply chain operations.

## Future Improvements

The prototype can be extended into a more complete decentralized application through:

- **Interactive dashboard:** provide an overview of batches, participants, and lifecycle statuses.
- **QR-code traceability:** generate a unique QR code for each product batch.
- **Visual history:** display each batch's lifecycle as a chronological timeline.
- **Document management:** support document upload and off-chain storage with on-chain integrity references.
- **Automated testing:** expand test coverage for security, performance, and edge cases.
- **External integrations:** connect the application to ERP, IoT, and logistics systems.

## Author

**Rayen Mizouri**

- GitHub: [@Rayen-mizouri](https://github.com/Rayen-mizouri)

---

\<p align="center">
&#x20; Developed as an educational project exploring Ethereum smart contracts and supply chain traceability.
\</p>
