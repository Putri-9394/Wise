export default function Tentang() {
  return (
    <div className="max-w-xl mx-auto bg-white p-6 rounded shadow">
      <h2 className="text-2xl font-bold mb-4 text-primary">Tentang Aplikasi</h2>
      <p className="mb-4">
        Aplikasi ini merupakan Sistem Pendukung Keputusan (SPK) berbasis web untuk membantu mahasiswa Informatika dalam memilih laptop terbaik sesuai kebutuhan, menggunakan metode Simple Additive Weighting (SAW).
      </p>
      <h3 className="font-semibold text-lg mb-2">Developer</h3>
      <ul>
        <li><b>Nama:</b> [Nama Anda]</li>
        <li><b>NIM:</b> [NIM Anda]</li>
        <li><b>Prodi:</b> Informatika</li>
      </ul>
      <div className="mt-4 text-sm text-gray-500">
        Dibangun dengan Next.js, Tailwind CSS, shadcn/ui, dan Chart.js.<br />
        <b>Warna utama:</b> Biru keunguan<br />
        <b>Typography:</b> Inter, Poppins
      </div>
    </div>
  );
}