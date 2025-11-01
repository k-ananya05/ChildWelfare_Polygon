async function main() {
    const ChildWelfare = await ethers.getContractFactory("ChildWelfare");
    const contract = await ChildWelfare.deploy();
    await contract.deployed();
    console.log("ChildWelfare deployed to:", contract.address);
  }
  
  main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
  });
  