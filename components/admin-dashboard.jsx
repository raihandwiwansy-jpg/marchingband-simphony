/* eslint-disable react-hooks/static-components */
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import {
  CalendarDays, LayoutDashboard, Megaphone, Users, Images,
  Building2, LogOut, Menu, X, Upload, Plus, Trash2
} from "lucide-react";

const menu = [
  ["overview", "Overview", LayoutDashboard],
  ["training", "Jadwal Latihan", CalendarDays],
  ["announcements", "Pengumuman", Megaphone],
  ["members", "Anggota", Users],
  ["gallery", "Dokumentasi", Images],
  ["organization", "Pengaturan", Building2]
];

const galleryCategories = ["Performance", "Rehearsal", "Competition", "Events", "Organization"];

function Field({ label, children }) {
  return <label className="block text-xs font-bold uppercase tracking-wider text-white/50">{label}<div className="mt-2">{children}</div></label>;
}

function inputClass() {
  return "h-11 w-full rounded-lg border border-white/10 bg-black/30 px-3 text-sm text-white outline-none focus:border-gold";
}

export function AdminDashboard({ initialContent }) {
  const router = useRouter();
  const [active, setActive] = useState("overview");
  const [drawer, setDrawer] = useState(false);
  const [status, setStatus] = useState("");
  const [saving, setSaving] = useState(false);
  const [content, setContent] = useState(initialContent);

  async function saveFile(fileName, value) {
    setSaving(true);
    setStatus("");
    try {
      const response = await fetch(`/api/admin/content/${fileName}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(value)
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Gagal menyimpan.");
      setStatus("Perubahan berhasil disimpan.");
      return true;
    } catch (error) {
      setStatus(error.message);
      return false;
    } finally {
      setSaving(false);
    }
  }

  async function logout() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }

  async function uploadImage(file, onResult) {
    if (!file) return;
    setStatus("");
    setSaving(true);
    try {
      const form = new FormData();
      form.set("file", file);
      const response = await fetch("/api/admin/cloudinary-upload", { method: "POST", body: form });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error);
      onResult(data);
      setStatus("Foto berhasil diunggah.");
    } catch (error) {
      setStatus(error.message);
    } finally {
      setSaving(false);
    }
  }

  function switchTab(id) {
    setActive(id);
    setDrawer(false);
    setStatus("");
  }

  function JsonEditor({ fileName, valueKey, title }) {
    const [draft, setDraft] = useState(JSON.stringify(content[valueKey], null, 2));
    return (
      <form onSubmit={async (event) => {
        event.preventDefault();
        try {
          const parsed = JSON.parse(draft);
          if (await saveFile(fileName, parsed)) setContent((current) => ({ ...current, [valueKey]: parsed }));
        } catch {
          setStatus("JSON tidak valid.");
        }
      }}>
        <h2 className="font-display text-3xl">{title}</h2>
        <textarea value={draft} onChange={(event) => setDraft(event.target.value)} spellCheck="false" className="mt-5 min-h-[420px] w-full rounded-xl border border-white/10 bg-black/30 p-4 font-mono text-sm leading-6 outline-none focus:border-gold" />
        <button disabled={saving} className="mt-5 h-12 rounded-lg bg-gold px-6 text-sm font-bold text-ink disabled:opacity-60">Simpan</button>
      </form>
    );
  }

  function MembersManager() {
    const [items, setItems] = useState(content.members?.items || []);
    const update = (id, patch) => setItems((current) => current.map((item) => item.id === id ? { ...item, ...patch } : item));
    const addTrainer = () => {
      const count = items.filter((item) => item.division === "Pelatih").length;
      setItems((current) => [...current, { id: `pelatih-${count + 1}-${Date.now()}`, fullName: "", position: "Pelatih", division: "Pelatih", photo: "", biography: "", contact: "", active: false }]);
    };
    const deleteMember = (item) => {
      if (!window.confirm(`Hapus data ${item.fullName || item.position}?`)) return;
      if (item.division === "Pelatih") setItems((current) => current.filter((entry) => entry.id !== item.id));
      else setItems((current) => current.map((entry) => entry.id === item.id ? { ...entry, fullName: "", photo: "", biography: "", contact: "", active: false } : entry));
    };
    const save = async () => {
      const value = { items };
      if (await saveFile("members.json", value)) setContent((current) => ({ ...current, members: value }));
    };

    return (
      <div>
        <div className="flex items-end justify-between"><h2 className="font-display text-3xl">Kelola Anggota</h2><button type="button" onClick={addTrainer} className="flex h-11 items-center gap-2 rounded-lg border border-gold/40 px-4 text-sm text-gold-light"><Plus size={16} /> Pelatih</button></div>
        <div className="mt-6 space-y-8">
          {["Core Leadership", "Divisi IT", "Divisi SDM", "Divisi Keamanan", "Pelatih"].map((division) => (
            <section key={division}>
              <h3 className="eyebrow">{division}</h3>
              <div className="mt-4 grid gap-4 lg:grid-cols-2">
                {items.filter((item) => item.division === division).map((item) => (
                  <article key={item.id} className="rounded-xl border border-white/10 bg-surface p-4">
                    <div className="grid gap-4 sm:grid-cols-[110px_1fr]">
                      <div className="grid aspect-[4/5] place-items-center overflow-hidden rounded-lg border border-white/10 bg-black/30">
                        {item.photo ? <img src={item.photo} alt={item.fullName || item.position} className="h-full w-full object-cover" /> : <Upload size={20} className="text-white/25" />}
                      </div>
                      <div className="space-y-3">
                        <Field label="Nama lengkap"><input value={item.fullName} onChange={(event) => update(item.id, { fullName: event.target.value })} className={inputClass()} /></Field>
                        <Field label="Posisi"><input value={item.position} onChange={(event) => update(item.id, { position: event.target.value })} className={inputClass()} /></Field>
                      </div>
                    </div>
                    <div className="mt-3 grid gap-3 sm:grid-cols-2">
                      <Field label="Biografi"><input value={item.biography} onChange={(event) => update(item.id, { biography: event.target.value })} className={inputClass()} /></Field>
                      <Field label="Kontak"><input value={item.contact} onChange={(event) => update(item.id, { contact: event.target.value })} className={inputClass()} /></Field>
                    </div>
                    <Field label="URL foto manual"><input value={item.photo} onChange={(event) => update(item.id, { photo: event.target.value })} placeholder="https://..." className={inputClass()} /></Field>
                    <div className="mt-3 flex items-center justify-between">
                      <label className="flex items-center gap-2 text-sm text-white/60"><input type="checkbox" checked={item.active} onChange={(event) => update(item.id, { active: event.target.checked })} /> Aktif</label>
                      <div className="flex items-center gap-2">
                        <label className="grid h-10 w-10 cursor-pointer place-items-center rounded-lg border border-white/10 text-white/50" title="Unggah Cloudinary"><Upload size={16} /><input type="file" accept="image/*" className="hidden" onChange={(event) => uploadImage(event.target.files?.[0], (data) => update(item.id, { photo: data.url }))} /></label>
                        <button type="button" onClick={() => deleteMember(item)} className="grid h-10 w-10 place-items-center rounded-lg border border-red-400/20 text-red-300" aria-label="Hapus"><Trash2 size={16} /></button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          ))}
        </div>
        <button type="button" disabled={saving} onClick={save} className="mt-8 h-12 rounded-lg bg-gold px-6 text-sm font-bold text-ink disabled:opacity-60">Simpan anggota</button>
      </div>
    );
  }

  function TrainingManager() {
    const [training, setTraining] = useState(content.training || { schedule: [], announcement: "", updatedAt: "" });
    const update = (index, patch) => setTraining((current) => ({ ...current, schedule: current.schedule.map((item, i) => i === index ? { ...item, ...patch } : item) }));
    const add = () => setTraining((current) => ({ ...current, schedule: [...(current.schedule || []), { id: `training-${Date.now()}`, day: "Senin", start: "15:00", end: "18:00", location: "", description: "", active: true }] }));
    const remove = (index) => { if (window.confirm("Hapus jadwal ini?")) setTraining((current) => ({ ...current, schedule: current.schedule.filter((_, i) => i !== index) })); };
    const save = async () => {
      const value = { ...training, updatedAt: new Date().toLocaleDateString("id-ID") };
      if (await saveFile("training.json", value)) setContent((current) => ({ ...current, training: value }));
    };
    return (
      <div>
        <h2 className="font-display text-3xl">Jadwal Latihan</h2>
        <Field label="Pengumuman penting"><textarea value={training.announcement || ""} onChange={(event) => setTraining({ ...training, announcement: event.target.value })} className="min-h-24 w-full rounded-lg border border-white/10 bg-black/30 p-3 text-sm outline-none focus:border-gold" /></Field>
        <div className="mt-6 space-y-4">{(training.schedule || []).map((item, index) => (
          <article key={item.id || index} className="grid gap-3 rounded-xl border border-white/10 bg-surface p-4 md:grid-cols-6">
            <Field label="Hari"><input value={item.day} onChange={(event) => update(index, { day: event.target.value })} className={inputClass()} /></Field>
            <Field label="Mulai"><input type="time" value={item.start} onChange={(event) => update(index, { start: event.target.value })} className={inputClass()} /></Field>
            <Field label="Selesai"><input type="time" value={item.end} onChange={(event) => update(index, { end: event.target.value })} className={inputClass()} /></Field>
            <Field label="Lokasi"><input value={item.location} onChange={(event) => update(index, { location: event.target.value })} className={inputClass()} /></Field>
            <Field label="Aktif"><select value={String(item.active)} onChange={(event) => update(index, { active: event.target.value === "true" })} className={inputClass()}><option value="true">Aktif</option><option value="false">Tidak aktif</option></select></Field>
            <button type="button" onClick={() => remove(index)} className="mt-5 grid h-11 place-items-center rounded-lg border border-red-400/20 text-red-300" aria-label="Hapus jadwal"><Trash2 size={16} /></button>
            <div className="md:col-span-6"><Field label="Deskripsi"><input value={item.description || ""} onChange={(event) => update(index, { description: event.target.value })} className={inputClass()} /></Field></div>
          </article>
        ))}</div>
        <div className="mt-5 flex gap-3"><button type="button" onClick={add} className="flex h-12 items-center gap-2 rounded-lg border border-gold/40 px-5 text-sm text-gold-light"><Plus size={16} /> Tambah jadwal</button><button type="button" disabled={saving} onClick={save} className="h-12 rounded-lg bg-gold px-6 text-sm font-bold text-ink">Simpan</button></div>
      </div>
    );
  }

  function GalleryManager() {
    const [gallery, setGallery] = useState(content.gallery || { items: [], updatedAt: "" });
    const update = (index, patch) => setGallery((current) => ({ ...current, items: current.items.map((item, i) => i === index ? { ...item, ...patch } : item) }));
    const add = () => setGallery((current) => ({ ...current, items: [...(current.items || []), { id: `gallery-${Date.now()}`, title: "", description: "", category: "Organization", image: "", featured: false }] }));
    const remove = (index) => { if (window.confirm("Hapus dokumentasi ini?")) setGallery((current) => ({ ...current, items: current.items.filter((_, i) => i !== index) })); };
    const save = async () => {
      const value = { ...gallery, updatedAt: new Date().toLocaleDateString("id-ID") };
      if (await saveFile("gallery.json", value)) setContent((current) => ({ ...current, gallery: value }));
    };
    return (
      <div>
        <h2 className="font-display text-3xl">Dokumentasi</h2>
        <div className="mt-6 grid gap-4 lg:grid-cols-2">{gallery.items.map((item, index) => (
          <article key={item.id || index} className="rounded-xl border border-white/10 bg-surface p-4">
            {item.image ? <img src={item.image} alt={item.title || "Dokumentasi"} className="aspect-[16/9] w-full rounded-lg object-cover" /> : <div className="aspect-[16/9] rounded-lg border border-dashed border-white/10" />}
            <div className="mt-4 grid gap-3">
              <Field label="Judul"><input value={item.title} onChange={(event) => update(index, { title: event.target.value })} className={inputClass()} /></Field>
              <Field label="Deskripsi"><input value={item.description || ""} onChange={(event) => update(index, { description: event.target.value })} className={inputClass()} /></Field>
              <Field label="Kategori"><select value={item.category} onChange={(event) => update(index, { category: event.target.value })} className={inputClass()}>{galleryCategories.map((category) => <option key={category}>{category}</option>)}</select></Field>
              <Field label="URL gambar"><input value={item.image} onChange={(event) => update(index, { image: event.target.value })} className={inputClass()} /></Field>
              <div className="flex items-center justify-between"><label className="flex items-center gap-2 text-sm text-white/60"><input type="checkbox" checked={item.featured} onChange={(event) => update(index, { featured: event.target.checked })} /> Featured</label><div className="flex gap-2"><label className="grid h-10 w-10 cursor-pointer place-items-center rounded-lg border border-white/10"><Upload size={16} /><input type="file" accept="image/*" className="hidden" onChange={(event) => uploadImage(event.target.files?.[0], (data) => update(index, { image: data.url }))} /></label><button type="button" onClick={() => remove(index)} className="grid h-10 w-10 place-items-center rounded-lg border border-red-400/20 text-red-300"><Trash2 size={16} /></button></div></div>
            </div>
          </article>
        ))}</div>
        <div className="mt-5 flex gap-3"><button type="button" onClick={add} className="flex h-12 items-center gap-2 rounded-lg border border-gold/40 px-5 text-sm text-gold-light"><Plus size={16} /> Tambah dokumentasi</button><button type="button" disabled={saving} onClick={save} className="h-12 rounded-lg bg-gold px-6 text-sm font-bold text-ink">Simpan</button></div>
      </div>
    );
  }

  function AnnouncementsManager() {
    return <JsonEditor fileName="announcements.json" valueKey="announcements" title="Pengumuman" />;
  }

  return (
    <main className="min-h-screen bg-[#0b0b0b] md:grid md:grid-cols-[240px_1fr]">
      {drawer && <button type="button" aria-label="Tutup menu" onClick={() => setDrawer(false)} className="fixed inset-0 z-40 bg-black/70 md:hidden" />}
      <aside className={`fixed inset-y-0 left-0 z-50 w-[280px] border-r border-white/5 bg-surface p-5 transition-transform md:sticky md:top-0 md:h-screen md:w-auto md:translate-x-0 ${drawer ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="flex items-center justify-between"><div className="flex items-center gap-3"><Image src="/images/marching-band-simphony-logo.png" alt="Logo Marching Band Simphony" width={44} height={44} className="h-11 w-11 rounded-full border border-gold/40 bg-white object-cover" /><p className="font-display">Admin</p></div><button type="button" onClick={() => setDrawer(false)} className="md:hidden"><X size={20} /></button></div>
        <nav className="mt-8 space-y-1">{menu.map(([id, label, Icon]) => <button key={id} type="button" onClick={() => switchTab(id)} className={`flex h-11 w-full items-center gap-3 rounded-lg px-3 text-sm ${active === id ? "bg-gold text-ink" : "text-white/55 hover:bg-white/5"}`}><Icon size={17} />{label}</button>)}</nav>
        <button type="button" onClick={logout} className="mt-8 flex h-11 w-full items-center gap-3 rounded-lg px-3 text-sm text-white/45 hover:bg-white/5"><LogOut size={17} />Keluar</button>
      </aside>
      <section className="min-w-0 p-5 sm:p-8 lg:p-10">
        <header className="mb-8 flex items-center justify-between"><button type="button" onClick={() => setDrawer(true)} className="grid h-11 w-11 place-items-center rounded-lg border border-white/10 md:hidden"><Menu size={20} /></button><div><p className="text-xs uppercase tracking-[.18em] text-gold">Dashboard Administrator</p><h1 className="mt-2 font-display text-4xl">{menu.find(([id]) => id === active)?.[1]}</h1></div></header>
        {status && <div role="status" className={`mb-5 rounded-lg border p-3 text-sm ${status.includes("berhasil") ? "border-gold/20 bg-gold/5 text-gold-light" : "border-red-400/20 bg-red-400/10 text-red-200"}`}>{status}</div>}
        {active === "overview" && <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{[
          ["Jadwal", content.training?.schedule?.filter((item) => item.active).length || 0],
          ["Pengumuman", content.announcements?.items?.length || 0],
          ["Anggota aktif", content.members?.items?.filter((item) => item.active).length || 0],
          ["Dokumentasi", content.gallery?.items?.length || 0]
        ].map(([label, value]) => <article key={label} className="rounded-xl border border-white/10 bg-surface p-5"><p className="text-xs text-white/45">{label}</p><p className="mt-3 font-display text-4xl">{value}</p></article>)}</div>}
        {active === "members" && <MembersManager />}
        {active === "training" && <TrainingManager />}
        {active === "gallery" && <GalleryManager />}
        {active === "announcements" && <AnnouncementsManager />}
        {active === "organization" && <JsonEditor fileName="organization.json" valueKey="organization" title="Pengaturan Organisasi" />}
      </section>
    </main>
  );
}
