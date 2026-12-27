"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";

const links = [
  { href: "/academy", label: "Academy" },
  { href: "/e-tahfiz", label: "e-Tahfiz" },
  { href: "/foundation", label: "Foundation" },
  { href: "/", label: "Home" },
  { href: "/gallery", label: "Gallery" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const visibleLinks = links.filter((l) =>
    l.href === "/" ? pathname !== "/" : !pathname.startsWith(l.href)
  );

  return (
    <header className="bg-purple-950 text-white sticky top-0 z-50 shadow-lg">
      <nav className="max-w-6xl mx-auto flex items-center gap-5 px-4 py-3">
        <Link href="/" className="font-extrabold text-lg mr-auto tracking-wide">
          Noorul<span className="text-yellow-400">-Hudaa</span>
        </Link>

        <div className="hidden md:flex items-center gap-5">
          {visibleLinks.map((l) => (
            <Link key={l.href} href={l.href} className="text-sm font-medium hover:text-yellow-300 transition">
              {l.label}
            </Link>
          ))}
          <Link href="/register" className="bg-yellow-400 text-purple-950 px-4 py-1.5 rounded-full text-sm font-bold hover:bg-yellow-300 transition">
            Register
          </Link>
          <Link href="/login" className="border border-yellow-400 text-yellow-300 px-4 py-1.5 rounded-full text-sm font-semibold hover:bg-purple-900 transition">
            Login
          </Link>
        </div>

        <button
          onClick={() => setOpen(!open)}
          aria-label="Menu"
          className="md:hidden text-yellow-400 text-2xl font-bold px-2"
        >
          {open ? "✕" : "☰"}
        </button>
      </nav>

      {open && (
        <div className="md:hidden border-t border-purple-800 px-4 py-4 flex flex-col gap-3">
          {visibleLinks.map((l) => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="font-medium hover:text-yellow-300">
              {l.label}
            </Link>
          ))}
          <Link href="/register" onClick={() => setOpen(false)} className="bg-yellow-400 text-purple-950 px-4 py-2 rounded-full font-bold text-center">
            Register
          </Link>
          <a href="https://wa.me/18156901547" target="_blank" rel="noopener noreferrer" className="border border-yellow-400 text-yellow-300 px-4 py-2 rounded-full font-semibold text-center">
            Chat on WhatsApp
          </a>
          <Link href="/login" onClick={() => setOpen(false)} className="border border-purple-700 text-purple-200 px-4 py-2 rounded-full font-semibold text-center">
            Login
          </Link>
        </div>
      )}
    </header>
  );
}
