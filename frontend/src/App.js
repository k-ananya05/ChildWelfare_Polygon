import React, { useState } from "react";
import { uploadJSONToIPFS } from "./pinata";

function App() {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [status, setStatus] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = { name, age };

    try {
      const cid = await uploadJSONToIPFS(data);
      setStatus(`Uploaded to IPFS! CID: ${cid}`);
    } catch (err) {
      setStatus("❌ Error uploading to IPFS. Check console.");
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Upload to IPFS</h2>
      <form onSubmit={handleSubmit}>
        <input placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} /><br/>
        <input placeholder="Age" value={age} onChange={(e) => setAge(e.target.value)} /><br/>
        <button type="submit">Upload</button>
      </form>
      <p>{status}</p>
    </div>
  );
}

export default App;
