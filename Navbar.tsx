import Link from "next/link";
import clsx from "clsx";

const navs = [
  { href: "/", label: "Home" },
  { href: "/data", label: "Data Laptop" },
  { href: "/kriteria", label: "Kriteria" },
  { href: "/perhitungan", label: "Perhitungan SAW" },
  { href: "/hasil", label: "Hasil" },
  { href: "/tentang", label: "Tentang" }
];

export default function Navbar() {
  return (
    <nav className="bg-white shadow mb-6">
      <div className="max-w-5xl mx-auto flex items-center px-4 py-3">
        <span className="font-bold text-primary text-lg mr-8">
          SPK Laptop
        </span>
        <div className="flex gap-5">
          {navs.map(nav => (
            <Link key={nav.href} href={nav.href} className={clsx(
              "hover:text-primary transition-colors font-medium"
            )}>
              {nav.label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}