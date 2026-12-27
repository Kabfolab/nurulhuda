import Link from "next/link";

const programs = [
  {
    title: "Noorul-Hudaa Academy",
    text: "Tarbiyah and Tahfiz Program (Hybrid). Structured Qur'an memorisation, character development, ages 10+, Osogbo and online.",
    href: "/academy",
    button: "Explore Academy",
  },
  {
    title: "e-Tahfiz Program",
    text: "Online Tahfiz classes from anywhere in the world via Google Meet, with audio, video, and lesson materials.",
    href: "/e-tahfiz",
    button: "Join e-Tahfiz",
  },
  {
    title: "Ummah Support Foundation",
    text: "Food support, Ramadan iftar, Qurbaani, Zakat distribution, mosque and school construction, wells and boreholes.",
    href: "/foundation",
    button: "Support the Foundation",
  },
];

export default function HomePage() {
  return (
    <div>
      <section className="bg-purple-950 text-white">
        <div className="max-w-6xl mx-auto px-4 py-16 md:py-24 text-center">
          <p className="text-yellow-400 font-bold tracking-widest text-sm uppercase">
            e-Tahfiz | Noorul-Hudaa Academy | Ummah Support Foundation
          </p>
          <h1 className="text-xl md:text-4xl font-extrabold mt-4 leading-tight">
            Memorise The Qur'an.
            <span className="text-yellow-400"> Live By It.</span>
          </h1>
          <p className="mt-5 text-purple-200 max-w-2xl mx-auto leading-relaxed">
            Nurturing righteous memorisers of the Noble Qur'an. Noorul-Hudaa
            Academy, e-Tahfiz online program, and Noorul-Hudaa Ummah Support
            Foundation, serving students and families worldwide.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/register" className="bg-yellow-400 text-purple-950 font-bold px-6 py-3 rounded-full hover:bg-yellow-300 transition">
              Register Now
            </Link>
            <a href="https://wa.me/18156901547" target="_blank" rel="noopener noreferrer" className="border-2 border-yellow-400 text-yellow-300 font-bold px-6 py-3 rounded-full hover:bg-purple-900 transition">
              Chat on WhatsApp
            </a>
          </div>
          <div className="mt-8 flex flex-wrap justify-center gap-2 text-sm font-bold">
            <span className="bg-purple-800 text-yellow-300 px-4 py-1.5 rounded-full">Classes Begin Sept 1, 2026</span>
            <span className="bg-purple-800 text-yellow-300 px-4 py-1.5 rounded-full">Ages 10+</span>
            <span className="bg-purple-800 text-yellow-300 px-4 py-1.5 rounded-full">Online Option Available</span>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 py-14">
        <h2 className="text-3xl font-extrabold text-purple-950 text-center">
          Our <span className="text-yellow-500">Programs</span>
        </h2>
        <div className="grid gap-6 md:grid-cols-3 mt-10">
          {programs.map((p) => (
            <article key={p.title} className="bg-white border-t-4 border-yellow-400 rounded-2xl shadow-lg p-6 flex flex-col hover:shadow-2xl hover:-translate-y-1 transition">
              <h3 className="text-xl font-extrabold text-purple-950">{p.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed mt-3 flex-1">{p.text}</p>
              <Link href={p.href} className="mt-5 bg-purple-900 text-yellow-300 text-center font-bold px-4 py-2.5 rounded-full hover:bg-purple-800 transition">
                {p.button}
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-purple-100">
        <div className="max-w-6xl mx-auto px-4 py-14 text-center">
          <h2 className="text-3xl font-extrabold text-purple-950">
            Start Your Child's Tahfiz Journey Today
          </h2>
          <p className="text-gray-700 mt-3">
            Hybrid at the Academy in Osogbo, or fully online with e-Tahfiz.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link href="/register" className="bg-purple-950 text-yellow-300 font-bold px-8 py-3 rounded-full hover:bg-purple-800 transition">
              Register Now
            </Link>
            <a href="https://wa.me/18156901547" target="_blank" rel="noopener noreferrer" className="bg-yellow-400 text-purple-950 font-bold px-8 py-3 rounded-full hover:bg-yellow-300 transition">
              WhatsApp Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
