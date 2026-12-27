"use client"

import { useState } from "react"
import { usePathname } from "next/navigation"

const LINKS = [
  { key: "academy", label: "Academy", href: "/academy" },
  { key: "etahfiz", label: "e-Tahfiz", href: "/e-tahfiz" },
  { key: "foundation", label: "Foundation", href: "/foundation" },
  { key: "home", label: "Home", href: "/" },
]

export default function NavMenu() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()

  const current =
    pathname === "/" ? "home" :
    pathname.startsWith("/academy") ? "academy" :
    pathname.startsWith("/e-tahfiz") ? "etahfiz" :
    pathname.startsWith("/foundation") ? "foundation" : ""

  const links = LINKS.filter(l => l.key !== current)

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        aria-label="Menu"
        className="w-11 h-11 rounded-xl bg-yellow-400 text-purple-950 text-xl font-black flex items-center justify-center"
      >
        {open ? "✕" : "☰"}
      </button>

      {open && (
        <div className="absolute right-0 top-14 w-52 bg-white rounded-2xl shadow-2xl border-t-4 border-yellow-400 p-2 z-50">
          {links.map(l => (
            <a key={l.key} href={l.href} className="block px-4 py-3 rounded-xl font-bold text-purple-950 hover:bg-purple-100">
              {l.label}
            </a>
          ))}
          <a href="/register" className="block px-4 py-3 rounded-xl font-extrabold bg-yellow-400 text-purple-950 text-center mt-2">
            Register
          </a>
        </div>
      )}
    </div>
  )
}
