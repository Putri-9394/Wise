import laptopsData from "../data/laptops.json";

export function normalize(data: any[], criteria: any, weights: any) {
  // Cost: harga, bobot (semakin kecil semakin baik)
  // Benefit: RAM, SSD, GPU (dummy), baterai (semakin besar semakin baik)
  // GPU diabaikan dalam perhitungan (string), bisa diadaptasi untuk nilai numerik jika diinginkan
  const max = (key: string) => Math.max(...data.map(d => d[key]));
  const min = (key: string) => Math.min(...data.map(d => d[key]));

  return data.map((d) => {
    return {
      ...d,
      norm: {
        harga: min("harga") / d.harga,
        ram: d.ram / max("ram"),
        ssd: d.ssd / max("ssd"),
        baterai: d.baterai / max("baterai"),
        bobot: min("bobot") / d.bobot
      }
    }
  });
}

export function calcSAW(normData: any[], weights: any) {
  return normData.map(d => ({
    ...d,
    score: (
      d.norm.harga * weights.harga +
      d.norm.ram * weights.ram +
      d.norm.ssd * weights.ssd +
      d.norm.baterai * weights.baterai +
      d.norm.bobot * weights.bobot
    )
  })).sort((a, b) => b.score - a.score);
}

export default function SAWSteps({ weights }: { weights: any }) {
  const normData = normalize(laptopsData, {}, weights);
  const sawResult = calcSAW(normData, weights);

  return (
    <div className="space-y-8">
      {/* Step 1: Normalisasi */}
      <div>
        <h4 className="font-bold mb-2">1. Tabel Normalisasi</h4>
        <table className="w-full border mb-2 text-xs">
          <thead>
            <tr className="bg-primary text-white">
              <th>Merk</th>
              <th>Seri</th>
              <th>Harga</th>
              <th>RAM</th>
              <th>SSD</th>
              <th>Baterai</th>
              <th>Bobot</th>
            </tr>
          </thead>
          <tbody>
            {normData.map(d => (
              <tr key={d.id} className="text-center bg-white even:bg-gray-50">
                <td>{d.merk}</td>
                <td>{d.seri}</td>
                <td>{d.norm.harga.toFixed(3)}</td>
                <td>{d.norm.ram.toFixed(3)}</td>
                <td>{d.norm.ssd.toFixed(3)}</td>
                <td>{d.norm.baterai.toFixed(3)}</td>
                <td>{d.norm.bobot.toFixed(3)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {/* Step 2: Pembobotan & Skor */}
      <div>
        <h4 className="font-bold mb-2">2. Skor Akhir (SAW)</h4>
        <table className="w-full border text-xs">
          <thead>
            <tr className="bg-primary text-white">
              <th>Merk</th>
              <th>Seri</th>
              <th>Skor</th>
            </tr>
          </thead>
          <tbody>
            {sawResult.map((d, i) => (
              <tr key={d.id} className="text-center bg-white even:bg-gray-50">
                <td>{d.merk}</td>
                <td>{d.seri}</td>
                <td className={i === 0 ? "font-bold text-primary" : ""}>{d.score.toFixed(3)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}