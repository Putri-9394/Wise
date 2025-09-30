import { useState } from "react";
import CriteriaForm from "../components/CriteriaForm";

export default function Kriteria() {
  const [weights, setWeights] = useState({});

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4 text-primary">Kriteria & Bobot</h2>
      <ul className="mb-4 pl-5 list-disc">
        <li>Harga</li>
        <li>RAM</li>
        <li>SSD</li>
        <li>GPU</li>
        <li>Baterai</li>
        <li>Bobot</li>
      </ul>
      <CriteriaForm onChange={setWeights} />
    </div>
  );
}