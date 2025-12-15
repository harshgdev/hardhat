// This setup uses Hardhat Ignition to manage smart contract deployments.
// Learn more about it at https://hardhat.org/ignition

const { buildModule } = require("@nomicfoundation/hardhat-ignition/modules");

module.exports = buildModule("SimpleStorageModule", (m) => {
  // Deploy the SimpleStorage contract (no constructor args)
  const simpleStorage = m.contract("SimpleStorage");

  // Return the deployed instance so you can reference it later
  return { simpleStorage };
});

