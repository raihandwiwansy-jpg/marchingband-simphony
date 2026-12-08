import Link from "next/link";

export default function NotFound() {
  return (
    <main className="grid min-h-[70vh] place-items-center px-5 pt-[76px] text-center">
      <div><p className="eyebrow">404</p><h1 className="mt-4 font-display text-5xl sm:text-7xl">Halaman tidak ditemukan</h1><p className="mt-5 text-white/50">Halaman yang Anda cari tidak tersedia.</p><Link href="/" className="mt-8 inline-flex h-12 items-center rounded-full bg-gold px-6 text-sm font-bold text-ink">Kembali ke beranda</Link></div>
    </main>
  );
}
