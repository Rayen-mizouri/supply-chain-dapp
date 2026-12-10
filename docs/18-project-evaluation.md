# 18. Project Evaluation

## 18.1. Evaluation Objective

This evaluation measures the behavior of the Supply Chain DApp using reproducible scenarios. It focuses on transaction performance, read performance, transaction cost, successful execution, access-control enforcement, traceability completeness, and resistance to invalid inputs.

Measurements should be performed first on the local Hardhat network and then, where applicable, on Sepolia. Local-network results must not be used as a substitute for public-network measurements.

## 18.2. Evaluation Environment

Record the environment used for each test campaign so that the results can be reproduced.

| Item | Value to record |
|---|---|
| Smart contract | `SupplyChain.sol` |
| Solidity compiler | Record the exact compiler version used for the build |
| Development framework | Hardhat 3 |
| Test suite | `supply-chain/test/SupplyChain.ts` |
| Frontend | HTML, CSS, JavaScript, Ethers.js |
| Wallet | MetaMask |
| Local test network | Hardhat network |
| Public test network | Sepolia, chain ID `11155111` |
| Contract address | Record the address deployed on the tested network |
| Test date | Record the date and time of the campaign |

Do not publish private keys, recovery phrases, or other wallet secrets in the evaluation report.

## 18.3. Evaluation Indicators

The following indicators are used to evaluate the prototype.

| Indicator | Measurement method | Interpretation |
|---|---|---|
| Lot creation time | Measure the time from transaction submission to confirmation. | Indicates how long a user waits for a lot-creation transaction. |
| Lot verification time | Measure the duration of reading a lot and its history. | Indicates the responsiveness of traceability queries. |
| Operation cost | Record the gas used by a transaction and multiply it by the gas price. | Estimates the transaction fee on the tested network. |
| Success rate | Successful valid transactions divided by all valid transactions submitted, multiplied by 100. | Measures the reliability of valid operations. |
| Rejected unauthorized operations | Count forbidden operations correctly rejected by the contract. | Evaluates role-based access control. |
| Traceability completeness | Recorded expected lifecycle steps divided by the total expected steps, multiplied by 100. | Measures whether the complete batch history is available. |
| Error resistance | Execute tests with invalid roles, invalid transitions, missing fields, and invalid identifiers. | Checks how the contract handles invalid operations and data. |

### Metric formulas

**Valid transaction success rate**

`Success rate (%) = (successful valid transactions / submitted valid transactions) × 100`

**Traceability completeness**

`Completeness (%) = (expected steps recorded / total expected steps) × 100`

**Transaction fee**

`Transaction fee (ETH) = gas used × effective gas price (in ETH)`

For a transaction receipt, record both `gasUsed` and `gasPrice` or the effective gas price field exposed by the network/provider. Keep the units consistent when calculating the fee.

## 18.4. Functional Test Scenarios

The current Hardhat test suite in `supply-chain/test/SupplyChain.ts` covers the following eight scenarios:

| Test | Scenario | Expected result |
|---:|---|---|
| 1 | Verify the deployer is the contract owner. | The deployer's address matches `owner`. |
| 2 | Verify participant role assignments. | Supplier, Manufacturer, Carrier, and Distributor roles are correct. |
| 3 | Create a lot as the supplier. | The lot is created with the expected product information and initial status. |
| 4 | Process a lot as the manufacturer. | The status changes from Created to Processed. |
| 5 | Record shipment as the carrier. | The status changes from Processed to InTransit. |
| 6 | Confirm delivery as the distributor. | The status changes from InTransit to Delivered. |
| 7 | Attempt unauthorized operations. | The contract rejects unauthorized or invalid operations. |
| 8 | Verify the lot history. | The history contains the four expected lifecycle records in order. |

Run the tests from the Hardhat project directory:

```powershell
cd supply-chain
npx hardhat test
```

Record the actual command output and test count for the evaluation report. A test scenario should only be marked as passed when the test command confirms it.

## 18.5. Performance Measurement Procedure

### A. Lot creation time

1. Prepare a test account with the Supplier role.
2. Submit a lot-creation transaction.
3. Record the submission time.
4. Record the confirmation time from the transaction receipt.
5. Calculate the elapsed time.
6. Repeat the test several times and report the average and range.

### B. Lot and history verification time

1. Select a lot with a known history.
2. Start a timer immediately before calling `getLot`, `getHistoryCount`, and `getHistoryStep`.
3. Stop the timer after all requested information has been received.
4. Repeat the measurement and report the average and range.

For frontend measurements, distinguish blockchain read time from the total time required to render the result in the browser.

### C. Transaction cost

For each transaction type, record the transaction hash, gas used, effective gas price, and calculated fee. Measure at least:

- Role assignment.
- Lot creation.
- Processing step.
- Transportation step.
- Delivery step.

Gas consumption is a property of the transaction execution, while the final fee also depends on the gas price at the time of execution.

### D. Access-control and error handling

Attempt the following invalid operations using separate test accounts:

- Create a lot from an account without the Supplier role.
- Assign a role from an account other than the owner.
- Process a lot from an account without the Manufacturer role.
- Record transportation before processing.
- Confirm delivery before transportation.
- Submit an empty description or location.
- Query a lot identifier that does not exist.

Record whether each operation is correctly rejected and note the returned revert reason where available.

## 18.6. Results Record

Enter measured values after running the experiments. Do not replace missing measurements with estimates.

| Indicator | Local Hardhat result | Sepolia result |
|---|---:|---:|
| Average lot creation time | To be measured | To be measured |
| Average lot/history read time | To be measured | To be measured |
| Lot creation gas used | To be recorded | To be recorded |
| Processing gas used | To be recorded | To be recorded |
| Transportation gas used | To be recorded | To be recorded |
| Delivery gas used | To be recorded | To be recorded |
| Valid transaction success rate | To be calculated | To be calculated |
| Unauthorized operations correctly rejected | To be verified | To be verified |
| Traceability completeness | To be calculated | To be calculated |

For each result, preserve the test date, number of repetitions, transaction hashes where applicable, and the environment configuration. Sepolia transaction hashes can be inspected using Sepolia Etherscan.

## 18.7. Analysis and Interpretation

The evaluation should answer the following questions:

- Can the supplier create a lot and retrieve its information?
- Can each participant perform only the operation assigned to its role?
- Are invalid lifecycle transitions rejected?
- Does the history preserve the expected sequence of Created, Processed, InTransit, and Delivered?
- How do read and transaction-confirmation times differ between the local network and Sepolia?
- How does gas consumption vary between the different operations?
- Are the observed results consistent across repeated tests?

Local Hardhat execution is useful for deterministic functional testing. Sepolia provides a more realistic public test environment, but its confirmation times and transaction fees vary with network conditions. Neither environment alone establishes production readiness.

## 18.8. Evaluation Conclusion

The project evaluation combines automated functional tests with measurable performance and reliability indicators. The existing test suite provides coverage for ownership, role assignment, the complete lot lifecycle, unauthorized operations, and history verification.

Performance figures and Sepolia transaction costs must be added only after running the corresponding experiments. This keeps the evaluation reproducible and avoids presenting unmeasured values as results.

The prototype should be considered an educational demonstration of blockchain-based supply chain traceability, not a certified industrial system. The security, governance, privacy, and operational limitations described in [Step 15 — Limitations and Precautions](15-limitations-and-precautions.md) remain applicable.
