"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { Reveal } from "@/components/reveal";

const categories = ["Semua", "Performance", "Rehearsal", "Competition", "Events", "Organization"];

export function GalleryClient({ items, updatedAt }) {
  const [category, setCategory] = useState("Semua");
  const [active, setActive] = useState(null);
  const filtered = category === "Semua" ? items : items.filter((item) => item.category === category);

  useEffect(() => {
    if (active === null) return;
    const onKey = (event) => {
      if (event.key === "Escape") setActive(null);
      if (event.key === "ArrowRight") setActive((active + 1) % filtered.length);
      if (event.key === "ArrowLeft") setActive((active - 1 + filtered.length) % filtered.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active, filtered.length]);

  return (
    <main className="pt-[76px]">
      <section className="border-b border-white/5 bg-[#0d0d0d] py-20 sm:py-28">
        <div className="container-shell">
          <Reveal><p className="eyebrow">Arsip Visual</p><h1 className="section-title mt-5">Dokumentasi <span className="text-gold-light">kegiatan.</span></h1></Reveal>
        </div>
      </section>
      <section className="container-shell py-12 sm:py-16">
        <div className="flex flex-wrap gap-2">
          {categories.map((item) => <button key={item} type="button" onClick={() => setCategory(item)} className={`rounded-full border px-5 py-3 text-xs transition-colors ${category === item ? "border-gold bg-gold text-ink" : "border-white/10 text-white/60 hover:border-gold/50"}`}>{item}</button>)}
        </div>
        {filtered.length === 0 ? (
          <Reveal className="mt-10 grid min-h-[280px] place-items-center rounded-2xl border border-dashed border-white/10 text-center">
            <div><p className="font-display text-3xl">Belum ada dokumentasi</p><p className="mt-3 text-sm text-white/45">Pengurus dapat menambahkan konten melalui dashboard administrator.</p></div>
          </Reveal>
        ) : (
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((item, index) => (
              <button key={item.id || index} type="button" onClick={() => setActive(index)} className="group aspect-[4/3] overflow-hidden rounded-xl border border-white/10 bg-secondary text-left">
                {item.image ? <img src={item.image} alt={item.title || "Dokumentasi organisasi"} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" /> : <div className="grid h-full place-items-center text-white/30">Gambar belum tersedia</div>}
              </button>
            ))}
          </div>
        )}
        <p className="mt-8 text-xs text-white/35">Pembaruan terakhir: {updatedAt}</p>
      </section>
      {active !== null && filtered[active] && (
        <div className="fixed inset-0 z-[70] grid place-items-center bg-black/95 p-4" role="dialog" aria-modal="true" aria-label="Pratinjau gambar">
          <button type="button" onClick={() => setActive(null)} className="absolute right-5 top-5 grid h-12 w-12 place-items-center rounded-full border border-white/15" aria-label="Tutup"><X /></button>
          {filtered[active].image ? <img src={filtered[active].image} alt={filtered[active].title || "Dokumentasi"} className="max-h-[82vh] max-w-full object-contain" /> : <p>Gambar belum tersedia</p>}
          <button type="button" onClick={() => setActive((active - 1 + filtered.length) % filtered.length)} className="absolute left-3 top-1/2 grid h-12 w-12 place-items-center rounded-full bg-white/10" aria-label="Gambar sebelumnya"><ChevronLeft /></button>
          <button type="button" onClick={() => setActive((active + 1) % filtered.length)} className="absolute right-3 top-1/2 grid h-12 w-12 place-items-center rounded-full bg-white/10" aria-label="Gambar berikutnya"><ChevronRight /></button>
        </div>
      )}
    </main>
  );
}
