const CONTRACT_ADDRESS = "0x331Df78d259D086d5A7aCFE6a18Ee26B6227F01D";
const EXPECTED_CHAIN_ID = 11155111n;
let provider, signer, contract, abi;

const $ = (id) => document.getElementById(id);
const statusNames = ["Created", "Processed", "In transit", "Delivered"];
const roleNames = ["None", "Supplier", "Manufacturer", "Carrier", "Distributor"];
const ZERO_HASH = "0x" + "00".repeat(32);

function showMessage(message, isError = false) {
  $("message").textContent = message;
  $("message").style.color = isError ? "#ff9b9b" : "#65d6c4";
}
function requireContract() {
  if (!contract) throw new Error("Connect MetaMask first.");
}
function friendlyError(error) {
  return error?.shortMessage || error?.reason || error?.message || "Unknown error";
}

async function connectWallet() {
  if (!window.ethereum) throw new Error("MetaMask is not installed.");
  if (!ethers.isAddress(CONTRACT_ADDRESS)) throw new Error("Set your Sepolia contract address in app.js first.");
  await window.ethereum.request({ method: "eth_requestAccounts" });
  provider = new ethers.BrowserProvider(window.ethereum);
  const network = await provider.getNetwork();
  if (network.chainId !== EXPECTED_CHAIN_ID) throw new Error("Switch MetaMask to Sepolia (chain ID 11155111).");
  signer = await provider.getSigner();
  const response = await fetch("./contracts/SupplyChain.json");
  if (!response.ok) throw new Error("Could not load contracts/SupplyChain.json.");
  const artifact = await response.json();
  abi = artifact.abi;
  contract = new ethers.Contract(CONTRACT_ADDRESS, abi, signer);
  const address = await signer.getAddress();
  $("account").textContent = address;
  $("network").textContent = "Connected network: Sepolia";
  $("connection").textContent = "Connected · Sepolia";
  showMessage("Wallet connected successfully.");
}

async function lookupLot() {
  requireContract();
  const value = $("lotId").value.trim();
  if (!/^[1-9]\d*$/.test(value)) throw new Error("Enter a valid lot ID.");
  const id = BigInt(value);
  const lot = await contract.getLot(id);
  const count = await contract.getHistoryCount(id);
  const lotData = {
    id: lot.id.toString(), productName: lot.productName,
    quantity: lot.quantity.toString(), unit: lot.unit, origin: lot.origin,
    status: statusNames[Number(lot.status)],
    createdAt: new Date(Number(lot.createdAt) * 1000).toLocaleString(),
    creator: lot.creator
  };
  let historyHtml = `<div class="history"><strong>History (${count.toString()} records)</strong>`;
  for (let i = 0n; i < count; i++) {
    const step = await contract.getHistoryStep(id, i);
    historyHtml += `<div class="history-item"><strong>${escapeHtml(statusNames[Number(step.status)])}</strong><br>${escapeHtml(step.description)} · ${escapeHtml(step.location)}<br><small>${new Date(Number(step.timestamp) * 1000).toLocaleString()} · ${escapeHtml(step.actor)}</small></div>`;
  }
  historyHtml += "</div>";
  $("lotResult").innerHTML = `<pre>${escapeHtml(JSON.stringify(lotData, null, 2))}</pre>${historyHtml}`;
}
function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
}
async function sendTransaction(promise, label) {
  const tx = await promise;
  showMessage(`${label} transaction submitted: ${tx.hash}`);
  const receipt = await tx.wait();
  showMessage(`${label} confirmed in block ${receipt.blockNumber}. Transaction: ${receipt.hash}`);
}

$("connect").addEventListener("click", async () => {
  try { await connectWallet(); } catch (e) { showMessage(friendlyError(e), true); }
});
$("lookup").addEventListener("click", async () => {
  try { await lookupLot(); showMessage("Lot and history loaded."); } catch (e) { showMessage(friendlyError(e), true); }
});
$("createLot").addEventListener("click", async () => {
  try {
    requireContract();
    const name = $("productName").value.trim(), quantity = $("quantity").value.trim();
    const unit = $("unit").value.trim(), origin = $("origin").value.trim();
    if (!name || !unit || !origin) throw new Error("Complete all lot fields.");
    if (!/^[1-9]\d*$/.test(quantity)) throw new Error("Quantity must be a positive whole number.");
    await sendTransaction(contract.createLot(name, BigInt(quantity), unit, origin), "Create lot");
    const next = await contract.nextLotId();
    $("lotId").value = (next - 1n).toString();
    await lookupLot();
  } catch (e) { showMessage(friendlyError(e), true); }
});
$("recordStep").addEventListener("click", async () => {
  try {
    requireContract();
    const id = $("stepLotId").value.trim(), description = $("description").value.trim(), location = $("location").value.trim();
    if (!/^[1-9]\d*$/.test(id)) throw new Error("Enter a valid lot ID.");
    if (!description || !location) throw new Error("Description and location are required.");
    const status = Number($("stepStatus").value);
    await sendTransaction(contract.recordStep(BigInt(id), status, description, location, ZERO_HASH), "Record stage");
    $("lotId").value = id;
    await lookupLot();
  } catch (e) { showMessage(friendlyError(e), true); }
});
$("assignRole").addEventListener("click", async () => {
  try {
    requireContract();
    const actor = $("actor").value.trim();
    if (!ethers.isAddress(actor)) throw new Error("Enter a valid Ethereum address.");
    const role = Number($("role").value);
    await sendTransaction(contract.assignRole(actor, role), "Assign role");
  } catch (e) { showMessage(friendlyError(e), true); }
});
if (window.ethereum) {
  window.ethereum.on("chainChanged", () => window.location.reload());
  window.ethereum.on("accountsChanged", () => window.location.reload());
}
