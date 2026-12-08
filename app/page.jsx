import Link from "next/link";
import { ArrowRight, CalendarDays, Camera, Users } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { getContent } from "@/lib/content";

export const metadata = {
  title: "Beranda",
  description: "Profil resmi, dokumentasi, jadwal latihan, dan struktur Marching Band Simphony."
};

export default async function HomePage() {
  const [settings, training, members] = await Promise.all([
    getContent("settings"),
    getContent("training"),
    getContent("members")
  ]);

  return (
    <main>
      <section className="hero-grid noise relative flex min-h-[680px] items-end overflow-hidden pt-32 sm:min-h-[720px]">
        <div className="absolute inset-y-0 right-0 hidden w-[42%] border-l border-gold/10 md:block">
          <div className="absolute bottom-0 right-[10%] h-[70%] w-[68%] rounded-t-[180px] border border-gold/15 bg-white/[.025]" />
        </div>
        <div className="container-shell relative z-10 pb-20 sm:pb-24">
          <Reveal>
            <p className="eyebrow mb-6">Marching Band Organization</p>
            <h1 className="max-w-[820px] font-display text-[clamp(62px,10vw,126px)] leading-[.82] tracking-[-.055em]">
              The spirit<br /><span className="text-gold-gradient">moves together.</span>
            </h1>
            <p className="mt-8 max-w-xl text-base leading-8 text-ivory/70 sm:text-lg">{settings.tagline}</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link href="/about" className="inline-flex h-14 items-center justify-center gap-3 rounded-full bg-gold px-7 text-sm font-bold text-ink transition-transform hover:-translate-y-1">Explore Our Story <ArrowRight size={17} /></Link>
              <Link href="/gallery" className="inline-flex h-14 items-center justify-center rounded-full border border-white/20 px-7 text-sm font-bold transition-colors hover:border-gold/60">View Gallery</Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-b border-white/5 bg-ink py-20 sm:py-28">
        <div className="container-shell grid gap-12 lg:grid-cols-[.7fr_1.3fr]">
          <Reveal><p className="eyebrow">Organization</p></Reveal>
          <Reveal>
            <h2 className="section-title">Tumbuh melalui <span className="text-gold-light">disiplin</span> dan harmoni.</h2>
            <p className="mt-7 max-w-2xl text-base leading-8 text-white/55">Portal resmi organisasi untuk mengenal identitas, aktivitas, jadwal latihan, perangkat organisasi, serta dokumentasi kegiatan Marching Band Simphony.</p>
          </Reveal>
        </div>
      </section>

      <section className="bg-[#0c0c0c] py-20 sm:py-28">
        <div className="container-shell">
          <Reveal><div className="mb-10 flex items-end justify-between"><div><p className="eyebrow">Explore</p><h2 className="mt-4 font-display text-4xl sm:text-5xl">Kenali organisasi</h2></div></div></Reveal>
          <div className="grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 md:grid-cols-3">
            {[
              [Users, "Tentang", "Profil, visi, misi, dan identitas organisasi.", "/about"],
              [CalendarDays, "Latihan", `${training.schedule?.length || 0} sesi terdaftar`, "/latihan"],
              [Camera, "Dokumentasi", "Galeri dokumentasi kegiatan.", "/gallery"]
            ].map(([Icon, title, text, href], index) => (
              <Reveal key={title} delay={index * .08}>
                <Link href={href} className="group block min-h-[230px] bg-surface p-7 transition-colors hover:bg-secondary sm:p-9">
                  <Icon className="text-gold" size={24} />
                  <h3 className="mt-12 font-display text-3xl">{title}</h3>
                  <p className="mt-3 text-sm leading-7 text-white/50">{text}</p>
                  <ArrowRight className="mt-6 text-gold transition-transform group-hover:translate-x-2" size={18} />
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="container-shell py-20 sm:py-28">
        <Reveal className="rounded-[28px] border border-gold/20 bg-[radial-gradient(circle_at_top_right,rgba(197,164,91,.12),transparent_36%),#111] px-6 py-14 text-center sm:px-12 sm:py-20">
          <p className="eyebrow">Together in rhythm</p>
          <h2 className="mx-auto mt-5 max-w-3xl font-display text-4xl leading-tight sm:text-6xl">Di setiap langkah, satu tujuan. Di setiap nada, satu identitas.</h2>
          <Link href="/perangkat" className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-gold-light">Lihat perangkat organisasi <ArrowRight size={16} /></Link>
        </Reveal>
      </section>
    </main>
  );
}
