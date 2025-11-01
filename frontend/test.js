const axios = require("axios");
require("dotenv").config();


const PINATA_API_KEY = "564651d55c9ad4379d4b";
const PINATA_SECRET_KEY = "6c576d7a44cb26b42eb9c0f6bcb50616cf64f3e09f86bac079c9135107adac80";

const data = { test: "Hello IPFS" };

async function run() {
  try {
    const res = await axios.post("https://api.pinata.cloud/pinning/pinJSONToIPFS", data, {
      headers: {
        pinata_api_key: PINATA_API_KEY,
        pinata_secret_api_key: PINATA_SECRET_KEY,
      },
    });
    console.log("IPFS CID:", res.data.IpfsHash);
  } catch (err) {
    console.error("Error uploading to IPFS:", err.response?.data || err.message);
  }
}

run();
