"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  ["Beranda", "/"],
  ["Tentang", "/about"],
  ["Dokumentasi", "/gallery"],
  ["Latihan", "/latihan"],
  ["Perangkat", "/perangkat"]
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  if (pathname.startsWith("/admin")) return null;

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all ${scrolled ? "border-b border-white/10 bg-ink/95 backdrop-blur-md" : "bg-gradient-to-b from-black/70 to-transparent"}`}>
      <nav className="container-shell flex h-[76px] items-center justify-between" aria-label="Navigasi utama">
        <Link href="/" className="flex items-center gap-3" aria-label="Beranda Marching Band Simphony">
          <Image
            src="/images/marching-band-simphony-logo.png"
            alt="Logo Marching Band Simphony"
            width={48}
            height={48}
            priority
            className="h-11 w-11 rounded-full border border-gold/60 bg-white object-cover"
          />
          <span className="hidden text-[13px] font-bold tracking-[.12em] sm:block">MARCHING BAND<br /><span className="text-gold-light">SIMPHONY</span></span>
        </Link>
        <div className="hidden items-center gap-5 lg:flex">
          {links.map(([label, href]) => (
            <Link key={href} href={href} className={`relative whitespace-nowrap py-3 text-[13px] transition-colors hover:text-gold-light ${pathname === href ? "text-gold-light" : "text-ivory/80"}`}>
              {label}
              {pathname === href && <span className="absolute bottom-1 left-0 h-px w-full bg-gold" />}
            </Link>
          ))}
          <Link
            href="/admin/login"
            className="ml-2 inline-flex h-11 items-center justify-center whitespace-nowrap rounded-full bg-gold px-5 text-[12px] font-extrabold text-ink shadow-[0_8px_24px_rgba(197,164,91,.12)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-gold-light active:translate-y-0"
            aria-label="Login Admin"
          >
            Login Admin
          </Link>
        </div>
        <button type="button" className="grid h-11 w-11 place-items-center lg:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label={open ? "Tutup menu" : "Buka menu"}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>
      {open && (
        <div className="max-h-[calc(100vh-76px)] overflow-y-auto border-t border-white/10 bg-ink px-5 py-5 lg:hidden">
          {links.map(([label, href]) => (
            <Link key={href} href={href} onClick={() => setOpen(false)} className="block border-b border-white/5 py-4 text-sm">{label}</Link>
          ))}
          <Link
            href="/admin/login"
            onClick={() => setOpen(false)}
            className="mt-5 flex h-12 w-full items-center justify-center rounded-full bg-gold px-5 text-sm font-extrabold text-ink transition-colors hover:bg-gold-light"
          >
            Login Admin
          </Link>
        </div>
      )}
    </header>
  );
}
