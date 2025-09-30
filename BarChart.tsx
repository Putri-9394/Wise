import { Bar } from "react-chartjs-2";
import { Chart, BarElement, CategoryScale, LinearScale, Tooltip, Legend } from "chart.js";
Chart.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend);

export default function BarChart({ data }: { data: any[] }) {
  return (
    <div className="bg-white p-4 rounded shadow max-w-2xl mx-auto">
      <Bar
        data={{
          labels: data.map(d => `${d.merk} ${d.seri}`),
          datasets: [{
            label: "Skor Akhir",
            data: data.map(d => d.score),
            backgroundColor: data.map((_, i) =>
              i === 0 ? "#7068F4" : "#bcb6fd"
            )
          }]
        }}
        options={{
          responsive: true,
          plugins: { legend: { display: false } }
        }}
      />
    </div>
  );
}