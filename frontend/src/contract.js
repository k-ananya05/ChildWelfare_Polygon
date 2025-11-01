import { BrowserProvider, Contract } from "ethers";
import ChildWelfareABI from "./ChildWelfare.json"; // Make sure this JSON is inside src/

// Replace this with your deployed contract address
const contractAddress = "0xef6179ED6fc267C29ca08ebF7A6Ec2709348de43";

// Function to get contract instance
export const getContract = async () => {
  if (!window.ethereum) {
    alert("MetaMask not detected!");
    return;
  }

  try {
    // Connect to MetaMask
    const provider = new BrowserProvider(window.ethereum);
    const signer = await provider.getSigner();

    // Create contract instance
    const contract = new Contract(contractAddress, ChildWelfareABI.abi, signer);
    return contract;
  } catch (err) {
    console.error("Error connecting to contract:", err);
    return null;
  }
};
