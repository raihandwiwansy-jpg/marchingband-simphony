import { Reveal } from "@/components/reveal";
import { getContent } from "@/lib/content";

export const metadata = { title: "Perangkat Organisasi", description: "Struktur kepengurusan dan perangkat Marching Band Simphony." };

export default async function StructurePage() {
  const members = await getContent("members");
  const sections = ["Core Leadership", "Divisi IT", "Divisi SDM", "Divisi Keamanan", "Pelatih"];
  const labels = {
    "Core Leadership": "Core Leadership",
    "Divisi IT": "Divisi IT",
    "Divisi SDM": "Divisi SDM",
    "Divisi Keamanan": "Divisi Keamanan",
    "Pelatih": "Pelatih"
  };
  return (
    <main className="pt-[76px]">
      <section className="border-b border-white/5 bg-[#0d0d0d] py-20 sm:py-28">
        <div className="container-shell"><Reveal><p className="eyebrow">Struktur Organisasi</p><h1 className="section-title mt-5">Perangkat <span className="text-gold-light">organisasi.</span></h1></Reveal></div>
      </section>
      <section className="container-shell py-16 sm:py-24">
        {sections.map((section) => {
          const sectionItems = (members.items || []).filter((item) => item.division === section);
          return (
            <section key={section} className="mb-16 last:mb-0">
              <div className="mb-6 flex items-center justify-between border-b border-white/10 pb-4"><h2 className="font-display text-3xl sm:text-4xl">{labels[section]}</h2><span className="text-xs text-white/35">{sectionItems.filter((item) => item.active).length} aktif</span></div>
              {sectionItems.length ? (
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {sectionItems.map((member, index) => (
                    <Reveal key={member.id || `${section}-${index}`} delay={(index % 4) * .06}>
                      <article className="surface-border min-h-[360px] overflow-hidden rounded-2xl bg-surface transition-transform hover:-translate-y-1">
                        <div className="grid aspect-[4/5] place-items-center overflow-hidden bg-gradient-to-br from-white/[.06] to-gold/[.04] text-xs text-white/30">
                          {member.photo ? <img src={member.photo} alt={member.fullName || member.position} loading="lazy" className="h-full w-full object-cover" /> : "Foto belum tersedia"}
                        </div>
                        <div className="p-5"><p className="eyebrow">{member.position}</p><h3 className="mt-2 font-display text-2xl">{member.fullName || "Nama belum tersedia"}</h3>{member.biography && <p className="mt-3 line-clamp-3 text-sm leading-6 text-white/45">{member.biography}</p>}</div>
                      </article>
                    </Reveal>
                  ))}
                </div>
              ) : <div className="grid min-h-[180px] place-items-center rounded-2xl border border-dashed border-white/10 text-sm text-white/35">Slot anggota belum tersedia</div>}
            </section>
          );
        })}
      </section>
    </main>
  );
}
