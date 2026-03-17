import { useState } from "react";
import { getContract } from "../utils/contract";

export default function ClaimCard({ signer }: any) {
  const [loading, setLoading] = useState(false);

  const handleClaim = async () => {
    if (!signer) return;

    try {
      setLoading(true);
      const contract = getContract(signer);
      const tx = await contract.claim();
      await tx.wait();

      alert("Claim success!");
    } catch (err) {
      console.error(err);
      alert("Claim failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <h2>Claim Your Tokens</h2>
      <button onClick={handleClaim} disabled={loading}>
        {loading ? "Claiming..." : "Claim Now"}
      </button>
    </div>
  );
}
