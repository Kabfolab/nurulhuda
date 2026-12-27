import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-purple-950 text-purple-200 mt-20 border-t-4 border-yellow-400">
      <div className="max-w-6xl mx-auto px-4 py-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="font-extrabold text-white text-lg">
            Noorul<span className="text-yellow-400">-Huda</span>
          </p>
          <p className="text-sm mt-2 leading-relaxed">
            Academy, e-Tahfiz Program, and Ummah Support Foundation.
          </p>
          <div className="flex gap-3 mt-4 text-sm font-bold">
            <a href="#" aria-label="Facebook" className="w-9 h-9 grid place-items-center rounded-full bg-purple-800 text-yellow-300 hover:bg-yellow-400 hover:text-purple-950 transition">f</a>
            <a href="#" aria-label="Instagram" className="w-9 h-9 grid place-items-center rounded-full bg-purple-800 text-yellow-300 hover:bg-yellow-400 hover:text-purple-950 transition">ig</a>
            <a href="#" aria-label="YouTube" className="w-9 h-9 grid place-items-center rounded-full bg-purple-800 text-yellow-300 hover:bg-yellow-400 hover:text-purple-950 transition">yt</a>
            <a href="#" aria-label="TikTok" className="w-9 h-9 grid place-items-center rounded-full bg-purple-800 text-yellow-300 hover:bg-yellow-400 hover:text-purple-950 transition">tt</a>
            <a href="#" aria-label="X" className="w-9 h-9 grid place-items-center rounded-full bg-purple-800 text-yellow-300 hover:bg-yellow-400 hover:text-purple-950 transition">x</a>
          </div>
        </div>

        <div className="flex flex-col gap-2 text-sm">
          <p className="font-bold text-yellow-400 mb-1">Programs</p>
          <Link href="/academy" className="hover:text-yellow-300">Noorul-Huda Academy</Link>
          <Link href="/e-tahfiz" className="hover:text-yellow-300">e-Tahfiz Program</Link>
          <Link href="/foundation" className="hover:text-yellow-300">Ummah Support Foundation</Link>
        </div>

        <div className="flex flex-col gap-2 text-sm">
          <p className="font-bold text-yellow-400 mb-1">Quick Links</p>
          <Link href="/register" className="hover:text-yellow-300">Register</Link>
          <Link href="/gallery" className="hover:text-yellow-300">Gallery</Link>
          <Link href="/login" className="hover:text-yellow-300">Parent / Student Login</Link>
        </div>

        <div className="flex flex-col gap-3 text-sm">
          <p className="font-bold text-yellow-400 mb-1">Contact Us</p>
          <a href="tel:+2348105115986" className="hover:text-yellow-300">
            Call: +234 810 511 5986
          </a>
          <a
            href="https://wa.me/18156901547"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-yellow-400 text-purple-950 font-bold px-4 py-2 rounded-full text-center hover:bg-yellow-300 transition"
          >
            Chat on WhatsApp
          </a>
          <p className="text-purple-300">WhatsApp: +1 (815) 690-1547</p>
        </div>
      </div>
      <p className="text-center text-xs text-purple-400 pb-6 px-4">
        Noorul-Huda Academy. All rights reserved.
      </p>
    </footer>
  );
}
