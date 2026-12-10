# 17. Expected Final Result

## 17.1. Project Objective

At the end of this tutorial, the expected result is a working prototype of an Ethereum-based supply chain traceability application.

The application demonstrates how supply chain participants can record and consult the lifecycle of a product batch through a Solidity smart contract and a Web3 interface.

## 17.2. Expected Functional Capabilities

The completed prototype is expected to support the following capabilities:

| Capability | Expected result |
|---|---|
| Create a product batch | A supplier can register a batch with its product information. |
| Assign participant roles | The contract owner can assign the appropriate role to each participant address. |
| Record product processing | An authorized manufacturer can record the processing stage. |
| Record transportation | An authorized carrier can record the transportation stage. |
| Confirm delivery | An authorized distributor can record the delivery stage. |
| Enforce permissions | Calls made by accounts without the required role are rejected. |
| Validate status transitions | Invalid or unauthorized transitions are rejected by the smart contract. |
| Consult batch information | Users can retrieve the information associated with a batch. |
| Consult traceability history | Users can inspect the recorded stages and their associated information. |
| Interact through a Web3 interface | Users can connect MetaMask and interact with the deployed contract through the web application. |

## 17.3. Expected Technical Components

The project brings together the following components:

- **Solidity smart contract:** implements batch management, participant roles, status transitions, and traceability history.
- **Ethereum development environment:** Hardhat 3 is used to compile and test the smart contract.
- **Automated tests:** the test suite checks the contract's expected behavior.
- **Web3 frontend:** HTML, CSS, JavaScript, and Ethers.js provide the user interface and blockchain interaction.
- **Wallet integration:** MetaMask connects the user account and authorizes transactions.
- **Test network:** Sepolia provides a public Ethereum test environment for deployment and interaction.
- **Blockchain explorer:** Sepolia Etherscan can be used to inspect transactions and the deployed contract.

## 17.4. Expected End-to-End Workflow

A typical traceability workflow follows these stages:

1. The supplier connects a wallet and creates a product batch.
2. The contract assigns a unique identifier to the new batch.
3. The contract owner assigns the required roles to the other participants.
4. The manufacturer records the processing operation.
5. The carrier records the transportation operation.
6. The distributor records the delivery operation.
7. An authorized user consults the batch details and complete history.

Each successful operation is recorded on the blockchain. The contract checks the caller's role and the validity of the requested operation before changing the batch state.

## 17.5. Verification of the Final Result

The final result should be verified through the following checks:

- Compile the smart contract successfully.
- Run the automated test suite and review the test results.
- Connect MetaMask to the intended network.
- Verify that the frontend uses the correct deployed contract address and ABI.
- Create a test batch and record its lifecycle stages using the appropriate participant accounts.
- Confirm that unauthorized operations are rejected.
- Consult the batch information and history after recording the operations.
- Inspect the corresponding Sepolia transactions on the blockchain explorer when testing on Sepolia.

Use test accounts and test ETH only. The contract address, network, deployment transaction, compiler version, source code, and ABI should be retained as deployment information.

## 17.6. Scope of the Delivered Prototype

The result of this tutorial is an educational prototype demonstrating blockchain-based traceability. It should not be confused with a complete industrial supply chain platform.

The industrial extensions described in [Step 14 — Industrial Architecture](14-industrial-architecture.md), such as ERP integration, QR-code workflows, IoT connectivity, dedicated backend services, and off-chain document storage, are possible future improvements rather than prerequisites for the current prototype.

The limitations and precautions described in [Step 15 — Limitations and Precautions](15-limitations-and-precautions.md) must also be considered before any real-world deployment.

## 17.7. Conclusion

The expected final result is a prototype that demonstrates the complete core traceability workflow: creating a product batch, assigning roles, recording processing and logistics operations, enforcing access permissions, and consulting the batch history.

It combines a Solidity smart contract, automated testing, a Web3 interface, MetaMask, and the Sepolia test network to illustrate how Ethereum can be applied to supply chain traceability.
