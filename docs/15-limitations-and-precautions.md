# 15. Project Limitations and Production Precautions

## 15.1. Current Project Scope

The Supply Chain DApp is an educational prototype designed to demonstrate how Ethereum smart contracts can improve traceability in a logistics workflow.

It supports:
- Creating and identifying product lots.
- Assigning roles to logistics participants.
- Recording processing, transportation, and delivery stages.
- Enforcing permissions and valid status transitions.
- Consulting lot information and its recorded history.
- Interacting with the smart contract through a Web3 interface.

The prototype demonstrates the technical principles of blockchain-based traceability. It is not yet a certified production system.

## 15.2. Smart Contract Security

Before deploying the application in a real business environment, the smart contract should undergo a professional security review.

Important precautions include:
- Audit access-control mechanisms and role assignments.
- Test unauthorized calls and invalid state transitions.
- Validate all function parameters.
- Review administrative privileges and role-revocation procedures.
- Test edge cases and unexpected transaction failures.
- Consider independent smart contract auditing before production deployment.

A blockchain transaction is generally irreversible. Contract logic must therefore be carefully tested before deployment.

## 15.3. Wallet and Key Management

Private keys and recovery phrases must remain confidential.

For a production environment:
- Never store private keys in frontend source code.
- Never commit `.env` files or credentials to GitHub.
- Use dedicated wallets for development and testing.
- Apply secure key-management procedures.
- Consider multisignature wallets for sensitive administrative operations.

## 15.4. Data Integrity and Physical Verification

Blockchain provides integrity and traceability for information recorded on-chain. However, it cannot independently guarantee that information entered by a participant is physically accurate.

For example, recording a product's origin does not prove that the product actually came from that location.

Additional verification mechanisms may be required:
- Authorized inspections.
- QR-code validation.
- Trusted IoT sensors.
- Digital certificates.
- Integration with enterprise information systems.

## 15.5. On-Chain and Off-Chain Storage

Storing large or confidential documents directly on a public blockchain is not recommended.

A production architecture should distinguish between:
- On-chain data: lot identifiers, status transitions, actor addresses, timestamps, and document hashes.
- Off-chain data: invoices, personal information, photographs, videos, and detailed business records.

Sensitive information should be stored in appropriately secured systems. Only suitable references or cryptographic hashes should be recorded on-chain.

## 15.6. Scalability and Operating Costs

Public blockchain transactions require gas fees. A larger logistics network may generate a significant number of transactions.

Before production deployment, the system should evaluate:
- Transaction costs.
- Network throughput.
- Expected number of participants and lots.
- Storage requirements.
- Possible Layer 2 or permissioned blockchain solutions.

## 15.7. Conclusion

The prototype demonstrates the potential of Ethereum for logistics traceability. However, real-world deployment requires additional security audits, reliable data verification, secure key management, privacy controls, and scalability planning.
