
import { expect } from "chai";
import { network } from "hardhat";
import { describe, it, beforeEach } from "mocha";

const { ethers } = await network.connect();

describe("SupplyChain", function () {
  let contract: any;
  let owner: any;
  let manufacturer: any;
  let carrier: any;
  let distributor: any;
  let unauthorized: any;

  const Role = {
    Supplier: 1,
    Manufacturer: 2,
    Carrier: 3,
    Distributor: 4,
  };

  const Status = {
    Created: 0,
    Processed: 1,
    InTransit: 2,
    Delivered: 3,
  };

  async function createLot() {
    await contract.createLot(
      "Olive Oil",
      1000,
      "Liters",
      "Sfax, Tunisia"
    );
  }

  async function processLot() {
    await contract.connect(manufacturer).recordStep(
      1,
      Status.Processed,
      "Production completed",
      "Factory",
      ethers.ZeroHash
    );
  }

  async function shipLot() {
    await contract.connect(carrier).recordStep(
      1,
      Status.InTransit,
      "Shipment started",
      "Sfax",
      ethers.ZeroHash
    );
  }

  beforeEach(async function () {
    [owner, manufacturer, carrier, distributor, unauthorized] =
      await ethers.getSigners();

    const SupplyChain = await ethers.getContractFactory("SupplyChain");
    contract = await SupplyChain.deploy();
    await contract.waitForDeployment();

    await contract.assignRole(
      manufacturer.address,
      Role.Manufacturer
    );

    await contract.assignRole(
      carrier.address,
      Role.Carrier
    );

    await contract.assignRole(
      distributor.address,
      Role.Distributor
    );
  });

  // TEST 1: The deployer is the owner
  it("1. Should set the deployer as owner", async function () {
    expect(await contract.owner()).to.equal(owner.address);
  });

  // TEST 2: Roles are correctly assigned
  it("2. Should assign the correct roles", async function () {
    expect(await contract.roles(owner.address)).to.equal(Role.Supplier);
    expect(await contract.roles(manufacturer.address)).to.equal(Role.Manufacturer);
    expect(await contract.roles(carrier.address)).to.equal(Role.Carrier);
    expect(await contract.roles(distributor.address)).to.equal(Role.Distributor);
  });

  // TEST 3: Supplier creates a lot
  it("3. Should allow the supplier to create a lot", async function () {
    await createLot();

    const lot = await contract.getLot(1);

    expect(lot.productName).to.equal("Olive Oil");
    expect(lot.quantity).to.equal(1000n);
    expect(lot.status).to.equal(Status.Created);
    expect(lot.creator).to.equal(owner.address);
  });

  // TEST 4: Manufacturer processes the lot
  it("4. Should allow the manufacturer to process the lot", async function () {
    await createLot();
    await processLot();

    const lot = await contract.getLot(1);

    expect(lot.status).to.equal(Status.Processed);
  });

  // TEST 5: Carrier records shipment
  it("5. Should allow the carrier to record shipment", async function () {
    await createLot();
    await processLot();
    await shipLot();

    const lot = await contract.getLot(1);

    expect(lot.status).to.equal(Status.InTransit);
  });

  // TEST 6: Distributor confirms delivery
  it("6. Should allow the distributor to confirm delivery", async function () {
    await createLot();
    await processLot();
    await shipLot();

    await contract.connect(distributor).recordStep(
      1,
      Status.Delivered,
      "Delivery confirmed",
      "Monastir",
      ethers.ZeroHash
    );

    const lot = await contract.getLot(1);

    expect(lot.status).to.equal(Status.Delivered);
  });

  // TEST 7: Unauthorized operations fail
  it("7. Should reject unauthorized operations", async function () {
    await expect(
      contract.connect(unauthorized).createLot(
        "Olive Oil",
        1000,
        "Liters",
        "Sfax"
      )
    ).to.be.revertedWith("Unauthorized role");

    await createLot();

    await expect(
      contract.connect(carrier).recordStep(
        1,
        Status.InTransit,
        "Unauthorized shipment",
        "Sfax",
        ethers.ZeroHash
      )
    ).to.be.revertedWith("Invalid transition");
  });

  // TEST 8: History contains the expected steps
  it("8. Should maintain the complete transaction history", async function () {
    await createLot();
    await processLot();
    await shipLot();

    await contract.connect(distributor).recordStep(
      1,
      Status.Delivered,
      "Delivery confirmed",
      "Monastir",
      ethers.ZeroHash
    );

    expect(await contract.getHistoryCount(1)).to.equal(4n);

    const expectedStatuses = [
      Status.Created,
      Status.Processed,
      Status.InTransit,
      Status.Delivered,
    ];

    for (let i = 0; i < expectedStatuses.length; i++) {
      const step = await contract.getHistoryStep(1, i);
      expect(step.status).to.equal(expectedStatuses[i]);
    }
  });
});
