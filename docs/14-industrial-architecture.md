# 14. Industrial Architecture

## 14.1. Introduction

The current Supply Chain DApp is a functional blockchain prototype demonstrating product traceability through Ethereum smart contracts.

For an industrial deployment, the solution must evolve into a distributed architecture integrating enterprise information systems, blockchain infrastructure, secure APIs, and off-chain storage.

The proposed architecture aims to provide:
- End-to-end product traceability.
- Secure interactions between supply chain participants.
- Tamper-evident tracking records.
- Integration with existing enterprise systems.
- Scalability and maintainability.
- Controlled access based on participant roles.

## 14.2. Proposed Global Architecture

The industrial solution is organized into five main layers.

### Layer 1 — User Interface

A web-based dashboard provides dedicated interfaces for:
- Suppliers.
- Manufacturers.
- Carriers.
- Distributors.
- Administrators.

Users can create product batches, update their status, consult transaction history, and verify product traceability.

The current prototype implements a web interface using HTML, CSS, JavaScript, MetaMask, and Ethers.js.

### Layer 2 — Application and API Layer

A backend API acts as an intermediary between enterprise applications and the blockchain.

Its responsibilities include:
- Authentication and authorization.
- Input validation.
- Business workflow management.
- Smart contract interaction.
- Transaction monitoring.
- Integration with ERP, WMS, and TMS systems.

A production implementation could use Node.js with Express or NestJS.

### Layer 3 — Blockchain Layer

The Ethereum smart contract is responsible for enforcing supply chain rules.

The implemented SupplyChain contract provides:

| Functionality | Implementation |
|---|---|
| Ownership management | Contract owner |
| Participant roles | Supplier, Manufacturer, Carrier, Distributor |
| Batch creation | createLot() |
| Role assignment | assignRole() |
| Supply chain updates | recordStep() |
| Batch consultation | getLot() |
| History consultation | getHistoryCount(), getHistoryStep() |
| Event emission | LotCreated, RoleAssigned, StepRecorded |

Smart contracts enforce role-based permissions and valid transitions between product states.

### Layer 4 — Off-chain Storage and Enterprise Systems

Not all industrial information should be stored directly on a public blockchain.

The proposed architecture separates operational data from blockchain verification records.

Examples of off-chain information:
- Invoices.
- Product certificates.
- Transportation documents.
- Inspection reports.
- High-resolution product images.

A secure database or distributed storage system can store these documents.

Their cryptographic hashes can be registered on-chain to help verify document integrity.

The current prototype stores batch information and tracking history directly in the smart contract. It does not yet implement external document storage.

### Layer 5 — External Infrastructure

The industrial system may integrate with:
- ERP: Enterprise Resource Planning.
- WMS: Warehouse Management System.
- TMS: Transportation Management System.
- IoT sensors: temperature, humidity, and GPS.
- QR codes: product identification and traceability.
- Monitoring and logging services.

These integrations are proposed extensions, not implemented features of the current prototype.

## 14.3. Architecture Diagram

```mermaid
flowchart TB
    subgraph USERS["Supply Chain Participants"]
        S[Supplier]
        M[Manufacturer]
        C[Carrier]
        D[Distributor]
        A[Administrator]
    end

    subgraph PRESENTATION["Presentation Layer"]
        UI[Web Dashboard]
        MM[MetaMask Wallet]
    end

    subgraph APPLICATION["Application Layer - Proposed"]
        API[Backend API]
        AUTH[Authentication and Authorization]
        INT[Enterprise Integration]
    end

    subgraph BLOCKCHAIN["Blockchain Layer"]
        SC[SupplyChain Smart Contract]
        ETH[Ethereum Network / Sepolia]
    end

    subgraph STORAGE["Off-chain Infrastructure - Proposed"]
        DB[(Database)]
        DOC[Document Storage]
    end

    subgraph EXTERNAL["External Systems - Proposed"]
        ERP[ERP / WMS / TMS]
        IOT[IoT Sensors]
        QR[QR Code System]
    end

    S --> UI
    M --> UI
    C --> UI
    D --> UI
    A --> UI

    UI --> MM
    UI --> API
    API --> AUTH
    API --> SC
    MM --> SC

    SC --> ETH
    API --> DB
    API --> DOC
    API --> INT

    INT --> ERP
    INT --> IOT
    INT --> QR
```

## 14.4. Example of a Product Traceability Workflow

A typical industrial workflow follows these stages:

1. The supplier creates a new product batch.
2. The smart contract assigns a unique batch identifier.
3. The manufacturer records the processing operation.
4. The carrier records the transportation operation.
5. The distributor confirms the delivery.
6. Authorized participants consult the complete history.

Each blockchain transaction is recorded with its actor, timestamp, location, description, and status.

The contract rejects unauthorized operations and invalid status transitions.

## 14.5. Security and Governance

A production architecture must implement additional security controls:

- Secure wallet and private-key management.
- Strong authentication for enterprise users.
- Role-based access control.
- Smart contract security audits.
- Monitoring of blockchain events.
- Secure API communication using HTTPS.
- Backup and recovery procedures.
- Protection of confidential off-chain information.
- Administrative governance and role revocation policies.

The current prototype implements contract ownership and role-based authorization. The additional controls are proposed production requirements.

## 14.6. Scalability Considerations

For a large-scale deployment, several improvements should be considered:

- Use event indexing to retrieve historical transactions efficiently.
- Introduce a backend service to process blockchain events.
- Store large documents off-chain.
- Evaluate Layer 2 networks to reduce transaction costs.
- Use caching for frequently accessed information.
- Monitor transaction confirmation times and network availability.

## 14.7. Conclusion

The proposed industrial architecture extends the current Ethereum prototype into a modular traceability platform.

The implemented smart contract provides the core business rules, while the proposed API, enterprise integrations, and off-chain infrastructure would support real-world operational requirements.

This separation makes the solution easier to maintain, extend, and integrate with existing supply chain information systems.
