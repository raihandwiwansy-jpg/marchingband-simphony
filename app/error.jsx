"use client";

export default function ErrorPage({ reset }) {
  return (
    <main className="grid min-h-[70vh] place-items-center px-5 pt-[76px] text-center">
      <div><p className="eyebrow">Terjadi kesalahan</p><h1 className="mt-4 font-display text-5xl">Konten belum dapat dimuat</h1><p className="mt-5 text-white/50">Silakan coba lagi. Konten lokal akan digunakan sebagai fallback bila tersedia.</p><button type="button" onClick={reset} className="mt-8 h-12 rounded-full bg-gold px-6 text-sm font-bold text-ink">Coba lagi</button></div>
    </main>
  );
}
