import Link from "next/link";

export default function Navbar() {
  return (
    <header className="bg-purple-950 text-white sticky top-0 z-50 shadow-lg">
      <nav className="max-w-6xl mx-auto flex flex-wrap items-center gap-x-5 gap-y-2 px-4 py-3">
        <Link href="/" className="font-extrabold text-lg mr-auto tracking-wide">
          Noorul<span className="text-yellow-400">-Huda</span>
        </Link>
        <Link href="/academy" className="text-sm font-medium hover:text-yellow-300 transition">Academy</Link>
        <Link href="/e-tahfiz" className="text-sm font-medium hover:text-yellow-300 transition">e-Tahfiz</Link>
        <Link href="/foundation" className="text-sm font-medium hover:text-yellow-300 transition">Foundation</Link>
        <Link href="/gallery" className="text-sm font-medium hover:text-yellow-300 transition">Gallery</Link>
        <Link href="/register" className="bg-yellow-400 text-purple-950 px-4 py-1.5 rounded-full text-sm font-bold hover:bg-yellow-300 transition">
          Register
        </Link>
        <Link href="/login" className="border border-yellow-400 text-yellow-300 px-4 py-1.5 rounded-full text-sm font-semibold hover:bg-purple-900 transition">
          Login
        </Link>
      </nav>
    </header>
  );
}
