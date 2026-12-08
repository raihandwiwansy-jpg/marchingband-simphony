"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function AdminLoginPage() {
  const router = useRouter();
  const [show, setShow] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(event) {
    event.preventDefault();
    setError("");
    const form = new FormData(event.currentTarget);
    const username = String(form.get("username") || "").trim();
    const password = String(form.get("password") || "");
    if (!username || !password) {
      setError("Username/email dan password wajib diisi.");
      return;
    }
    setLoading(true);
    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: form.get("username"), password: form.get("password") })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Login gagal.");
      router.push("/admin");
      router.refresh();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="grid min-h-screen place-items-center bg-[radial-gradient(circle_at_top,rgba(197,164,91,.12),transparent_38%),#080808] px-5 py-10">
      <Link href="/" className="absolute left-5 top-5 text-xs font-bold uppercase tracking-[.16em] text-gold-light sm:left-8 sm:top-8">← Beranda</Link>
      <form onSubmit={submit} className="w-full max-w-md rounded-2xl border border-white/10 bg-surface p-7 shadow-2xl sm:p-9">
        <Image
          src="/images/marching-band-simphony-logo.png"
          alt="Logo Marching Band Simphony"
          width={64}
          height={64}
          priority
          className="h-16 w-16 rounded-full border border-gold/40 bg-white object-cover"
        />
        <p className="mt-6 text-xs font-bold uppercase tracking-[.18em] text-gold">Area Administrator</p>
        <h1 className="mt-3 font-display text-4xl">Login Admin</h1>
        <p className="mt-2 text-sm text-white/45">Masuk untuk mengelola konten organisasi.</p>
        {error && <div role="alert" className="mt-5 rounded-lg border border-red-400/20 bg-red-400/10 p-3 text-sm text-red-200">{error}</div>}
        <label className="mt-7 block text-xs font-bold uppercase tracking-wider text-white/55" htmlFor="username">Username atau email</label>
        <input id="username" name="username" required autoComplete="username" className="mt-2 h-12 w-full rounded-lg border border-white/10 bg-black/30 px-4 text-sm outline-none transition-colors focus:border-gold" />
        <label className="mt-5 block text-xs font-bold uppercase tracking-wider text-white/55" htmlFor="password">Password</label>
        <div className="relative mt-2">
          <input id="password" name="password" required autoComplete="current-password" type={show ? "text" : "password"} className="h-12 w-full rounded-lg border border-white/10 bg-black/30 px-4 pr-12 text-sm outline-none transition-colors focus:border-gold" />
          <button type="button" onClick={() => setShow(!show)} className="absolute right-2 top-1 grid h-10 w-10 place-items-center text-white/50" aria-label={show ? "Sembunyikan password" : "Tampilkan password"}>{show ? <EyeOff size={18} /> : <Eye size={18} />}</button>
        </div>
        <button type="submit" disabled={loading} className="mt-6 h-12 w-full rounded-lg bg-gold text-sm font-bold text-ink disabled:opacity-60">{loading ? "Memproses..." : "Masuk"}</button>
      </form>
    </main>
  );
}
