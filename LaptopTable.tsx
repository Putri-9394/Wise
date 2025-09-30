import { useState } from "react";
import laptopsData from "../data/laptops.json";

interface Laptop {
  id: number;
  merk: string;
  seri: string;
  harga: number;
  ram: number;
  ssd: number;
  gpu: string;
  baterai: number;
  bobot: number;
}

export default function LaptopTable() {
  const [laptops, setLaptops] = useState<Laptop[]>(laptopsData as Laptop[]);
  const [form, setForm] = useState<Partial<Laptop>>({});
  const [editingId, setEditingId] = useState<number | null>(null);

  const handleChange = (e: any) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleAdd = () => {
    setLaptops([
      ...laptops,
      {
        ...form,
        id: Date.now(),
        harga: Number(form.harga),
        ram: Number(form.ram),
        ssd: Number(form.ssd),
        baterai: Number(form.baterai),
        bobot: Number(form.bobot)
      } as Laptop
    ]);
    setForm({});
  };

  const handleEdit = (laptop: Laptop) => {
    setEditingId(laptop.id);
    setForm(laptop);
  };

  const handleSave = () => {
    setLaptops(laptops.map(l =>
      l.id === editingId ? { ...form, id: editingId } as Laptop : l
    ));
    setEditingId(null);
    setForm({});
  };

  const handleDelete = (id: number) => {
    setLaptops(laptops.filter(l => l.id !== id));
  };

  return (
    <div>
      <table className="w-full border mb-8">
        <thead>
          <tr className="bg-primary text-white">
            <th className="p-2">Merk</th>
            <th>Seri</th>
            <th>Harga</th>
            <th>RAM</th>
            <th>SSD</th>
            <th>GPU</th>
            <th>Baterai</th>
            <th>Bobot</th>
            <th>Aksi</th>
          </tr>
        </thead>
        <tbody>
          {laptops.map(laptop => (
            <tr key={laptop.id} className="text-center bg-white even:bg-gray-50">
              <td className="p-2">{laptop.merk}</td>
              <td>{laptop.seri}</td>
              <td>Rp{laptop.harga.toLocaleString()}</td>
              <td>{laptop.ram} GB</td>
              <td>{laptop.ssd} GB</td>
              <td>{laptop.gpu}</td>
              <td>{laptop.baterai} jam</td>
              <td>{laptop.bobot} kg</td>
              <td>
                <button onClick={() => handleEdit(laptop)} className="text-blue-600 mr-2">Edit</button>
                <button onClick={() => handleDelete(laptop.id)} className="text-red-500">Hapus</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {/* Form */}
      <div className="bg-white p-4 rounded shadow-md">
        <h3 className="font-semibold mb-2">{editingId ? "Edit Laptop" : "Tambah Laptop"}</h3>
        <div className="grid grid-cols-2 gap-2">
          <input name="merk" placeholder="Merk" className="border p-2 rounded" value={form.merk || ""} onChange={handleChange} />
          <input name="seri" placeholder="Seri" className="border p-2 rounded" value={form.seri || ""} onChange={handleChange} />
          <input name="harga" placeholder="Harga" type="number" className="border p-2 rounded" value={form.harga || ""} onChange={handleChange} />
          <input name="ram" placeholder="RAM (GB)" type="number" className="border p-2 rounded" value={form.ram || ""} onChange={handleChange} />
          <input name="ssd" placeholder="SSD (GB)" type="number" className="border p-2 rounded" value={form.ssd || ""} onChange={handleChange} />
          <input name="gpu" placeholder="GPU" className="border p-2 rounded" value={form.gpu || ""} onChange={handleChange} />
          <input name="baterai" placeholder="Baterai (jam)" type="number" className="border p-2 rounded" value={form.baterai || ""} onChange={handleChange} />
          <input name="bobot" placeholder="Bobot (kg)" type="number" className="border p-2 rounded" value={form.bobot || ""} onChange={handleChange} />
        </div>
        <div className="mt-2">
          {editingId ? (
            <button className="bg-primary text-white px-4 py-2 rounded mr-2" onClick={handleSave}>Simpan</button>
          ) : (
            <button className="bg-primary text-white px-4 py-2 rounded" onClick={handleAdd}>Tambah</button>
          )}
          {editingId && (
            <button className="ml-2 text-gray-600" onClick={() => { setEditingId(null); setForm({}); }}>Batal</button>
          )}
        </div>
      </div>
    </div>
  );
}