import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-purple-950 text-purple-200 mt-20 border-t-4 border-yellow-400">
      <div className="max-w-6xl mx-auto px-4 py-10 grid gap-8 sm:grid-cols-2 md:grid-cols-3">
        <div>
          <p className="font-extrabold text-white text-lg">
            Noorul<span className="text-yellow-400">-Huda</span>
          </p>
          <p className="text-sm mt-2 leading-relaxed">
            Academy, e-Tahfiz Program, and Ummah Support Foundation.
          </p>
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
      </div>
      <p className="text-center text-xs text-purple-400 pb-6">
        Noorul-Huda Academy. All rights reserved.
      </p>
    </footer>
  );
}
