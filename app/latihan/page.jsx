import { Clock3, MapPin } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { getContent } from "@/lib/content";

export const metadata = { title: "Informasi Latihan", description: "Jadwal latihan dan pengumuman Marching Band Simphony." };

export default async function TrainingPage() {
  const training = await getContent("training");
  return (
    <main className="pt-[76px]">
      <section className="border-b border-white/5 bg-[#0d0d0d] py-20 sm:py-28">
        <div className="container-shell"><Reveal><p className="eyebrow">Informasi Latihan</p><h1 className="section-title mt-5">Jadwal yang <span className="text-gold-light">teratur.</span></h1></Reveal></div>
      </section>
      <section className="container-shell py-16 sm:py-24">
        {training.announcement && <Reveal className="mb-8 rounded-xl border border-gold/20 bg-gold/[.06] p-5 text-sm leading-7 text-gold-light">{training.announcement}</Reveal>}
        {(training.schedule || []).filter((item) => item.active !== false).length ? (
          <div className="grid gap-4 lg:grid-cols-2">
            {(training.schedule || []).filter((item) => item.active !== false).map((item, index) => (
              <Reveal key={`${item.day}-${index}`} delay={index * .06} className="surface-border rounded-2xl bg-surface p-6 sm:p-8">
                <p className="eyebrow">{item.day}</p>
                <h2 className="mt-5 font-display text-4xl">{item.start} — {item.end}</h2>
                <div className="mt-5 space-y-3 text-sm text-white/55">
                  <p className="flex items-center gap-3"><Clock3 size={16} className="text-gold" /> Durasi terdaftar</p>
                  <p className="flex items-center gap-3"><MapPin size={16} className="text-gold" /> {item.location}</p>
                  <p className="leading-7">{item.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        ) : <Reveal className="grid min-h-[260px] place-items-center rounded-2xl border border-dashed border-white/10 text-center"><p className="font-display text-3xl">Belum ada jadwal latihan</p></Reveal>}
        <p className="mt-8 text-xs text-white/35">Pembaruan terakhir: {training.updatedAt}</p>
      </section>
    </main>
  );
}
