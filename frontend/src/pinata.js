import axios from "axios";

// Replace with your actual Pinata API keys
const PINATA_API_KEY = "564651d55c9ad4379d4b";
const PINATA_SECRET_KEY = "6c576d7a44cb26b42eb9c0f6bcb50616cf64f3e09f86bac079c9135107adac80";

export const uploadJSONToIPFS = async (jsonData) => {
  try {
    const res = await axios.post(
      "https://api.pinata.cloud/pinning/pinJSONToIPFS",
      jsonData,
      {
        headers: {
          pinata_api_key: PINATA_API_KEY,
          pinata_secret_api_key: PINATA_SECRET_KEY,
          "Content-Type": "application/json"
        }
      }
    );

    console.log("IPFS upload successful:", res.data);
    return res.data.IpfsHash; // This is the CID you send to your contract
  } catch (err) {
    console.error("IPFS upload error:", err);
    throw err;
  }
};
