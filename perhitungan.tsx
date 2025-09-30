import { useState } from "react";
import CriteriaForm from "../components/CriteriaForm";
import SAWSteps from "../components/SAWSteps";

export default function Perhitungan() {
  const [weights, setWeights] = useState({
    harga: 3, ram: 3, ssd: 2, gpu: 2, baterai: 2, bobot: 1
  });

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4 text-primary">Perhitungan SAW</h2>
      <CriteriaForm onChange={setWeights} />
      <div className="my-8">
        <SAWSteps weights={weights} />
      </div>
    </div>
  );
}