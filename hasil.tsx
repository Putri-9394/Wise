import { useState } from "react";
import { normalize, calcSAW } from "../components/SAWSteps";
import CriteriaForm from "../components/CriteriaForm";
import BarChart from "../components/BarChart";
import laptopsData from "../data/laptops.json";

export default function Hasil() {
  const [weights, setWeights] = useState({
    harga: 3, ram: 3, ssd: 2, gpu: 2, baterai: 2, bobot: 1
  });

  const normData = normalize(laptopsData, {}, weights);
  const sawResult = calcSAW(normData, weights);

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4 text-primary">Hasil Rekomendasi</h2>
      <CriteriaForm onChange={setWeights} />
      <div className="my-8">
        <BarChart data={sawResult} />
      </div>
      <div className="text-center mt-6">
        <div className="text-lg">Laptop Terbaik:</div>
        <div className="text-2xl font-bold text-primary">{sawResult[0].merk} {sawResult[0].seri}</div>
        <div className="mt-2 text-gray-700">
          Skor: <span className="font-bold">{sawResult[0].score.toFixed(3)}</span>
        </div>
      </div>
    </div>
  );
}