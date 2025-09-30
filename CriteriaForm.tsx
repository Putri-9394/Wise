import { useState } from "react";

const criteriaList = [
  { nama: "Harga", key: "harga" },
  { nama: "RAM", key: "ram" },
  { nama: "SSD", key: "ssd" },
  { nama: "GPU", key: "gpu" },
  { nama: "Baterai", key: "baterai" },
  { nama: "Bobot", key: "bobot" }
];

export default function CriteriaForm({ onChange }: { onChange: (weights: any) => void }) {
  const [weights, setWeights] = useState({
    harga: 3, ram: 3, ssd: 2, gpu: 2, baterai: 2, bobot: 1
  });

  const handleChange = (key: string, value: number) => {
    const newWeights = { ...weights, [key]: value };
    setWeights(newWeights);
    onChange(newWeights);
  };

  return (
    <div className="bg-white p-4 rounded shadow w-full max-w-lg mx-auto">
      <h3 className="font-semibold mb-3">Bobot Preferensi Kriteria</h3>
      <form className="flex flex-col gap-3">
        {criteriaList.map(crit => (
          <div key={crit.key} className="flex items-center justify-between">
            <label>{crit.nama}</label>
            <input
              type="range"
              min={1}
              max={5}
              value={weights[crit.key as keyof typeof weights]}
              onChange={e => handleChange(crit.key, Number(e.target.value))}
              className="mx-2"
            />
            <span className="w-6 text-center">{weights[crit.key as keyof typeof weights]}</span>
          </div>
        ))}
      </form>
    </div>
  );
}