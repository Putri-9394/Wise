import Image from 'next/image'

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] gap-4">
      <Image src="/laptop-hero.svg" width={220} height={180} alt="Laptop" />
      <h1 className="text-3xl md:text-4xl font-bold text-primary text-center">
        SPK Pemilihan Laptop Mahasiswa Informatika
      </h1>
      <div className="mt-4 max-w-xl text-center text-lg text-gray-600">
        Membantu menentukan laptop terbaik berdasarkan kriteria kebutuhan mahasiswa.
      </div>
    </div>
  )
}