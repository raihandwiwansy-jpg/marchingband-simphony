"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

export function Footer() {
  const pathname = usePathname();
  if (pathname.startsWith("/admin")) return null;
  return (
    <footer className="border-t border-white/10 bg-[#090909]">
      <div className="container-shell grid gap-10 py-14 md:grid-cols-[1fr_auto]">
        <div>
          <div className="flex items-center gap-4">
            <Image
              src="/images/marching-band-simphony-logo.png"
              alt="Logo Marching Band Simphony"
              width={56}
              height={56}
              className="h-14 w-14 rounded-full border border-gold/50 bg-white object-cover"
            />
            <p className="font-display text-2xl">Marching Band Simphony</p>
          </div>
          <p className="mt-3 max-w-md text-sm leading-7 text-white/50">Precision in every step. Harmony in every sound.</p>
        </div>
        <div className="grid grid-cols-2 gap-x-10 gap-y-3 text-sm text-white/60">
          <Link href="/about">Tentang</Link>
          <Link href="/gallery">Dokumentasi</Link>
          <Link href="/latihan">Latihan</Link>
          <Link href="/perangkat">Perangkat</Link>
          <Link href="/admin/login" className="font-bold text-gold-light">Login Admin</Link>
        </div>
      </div>
      <div className="border-t border-white/5 py-5 text-center text-xs text-white/40">© {new Date().getFullYear()} Marching Band Simphony</div>
    </footer>
  );
}
