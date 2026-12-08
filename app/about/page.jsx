import { Reveal } from "@/components/reveal";
import { getContent } from "@/lib/content";

export const metadata = { title: "Tentang", description: "Profil, sejarah, visi, misi, dan identitas Marching Band Simphony." };

export default async function AboutPage() {
  const organization = await getContent("organization");
  return (
    <main className="pt-[76px]">
      <section className="border-b border-white/5 bg-[#0d0d0d] py-20 sm:py-28">
        <div className="container-shell">
          <Reveal><p className="eyebrow">Tentang Kami</p><h1 className="section-title mt-5 max-w-4xl">Identitas yang tumbuh dalam <span className="text-gold-light">harmoni.</span></h1></Reveal>
        </div>
      </section>
      <section className="container-shell grid gap-12 py-16 sm:py-24 lg:grid-cols-[.7fr_1.3fr]">
        <Reveal><h2 className="font-display text-3xl">Profil organisasi</h2></Reveal>
        <Reveal><p className="max-w-3xl text-lg leading-9 text-white/60">{organization.profile}</p></Reveal>
      </section>
      <section className="border-y border-white/5 bg-surface">
        <div className="container-shell grid divide-y divide-white/5 lg:grid-cols-2 lg:divide-x lg:divide-y-0">
          {[
            ["Sejarah", organization.history],
            ["Visi", organization.vision]
          ].map(([title, text]) => (
            <Reveal key={title} className="py-14 lg:px-10 lg:even:pr-0">
              <p className="eyebrow">{title}</p><p className="mt-5 max-w-xl text-lg leading-8 text-white/60">{text}</p>
            </Reveal>
          ))}
        </div>
      </section>
      <section className="container-shell grid gap-12 py-16 sm:py-24 lg:grid-cols-2">
        <Reveal><p className="eyebrow">Misi</p><div className="mt-6 space-y-3">{organization.mission.map((item) => <p key={item} className="border-l border-gold/50 pl-5 leading-7 text-white/65">{item}</p>)}</div></Reveal>
        <Reveal><p className="eyebrow">Nilai organisasi</p><div className="mt-6 grid grid-cols-2 gap-3">{organization.values.map((item) => <div key={item} className="surface-border rounded-xl p-5 text-sm">{item}</div>)}</div></Reveal>
      </section>
      <section className="container-shell pb-20"><Reveal className="rounded-2xl border border-gold/15 bg-secondary p-8"><p className="eyebrow">Filosofi logo</p><p className="mt-4 text-white/60">{organization.identity}</p></Reveal></section>
    </main>
  );
}
