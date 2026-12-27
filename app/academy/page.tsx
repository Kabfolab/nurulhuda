import Link from "next/link";

const features = [
  {
    title: "Tahfiz Program",
    text: "Structured Qur'an memorization with qualified teachers, revision system, and progress tracking for every student.",
  },
  {
    title: "Tarbiyah",
    text: "Character, manners, and Islamic values built into daily school life, not taught as theory only.",
  },
  {
    title: "Hybrid Learning",
    text: "Physical classes at the Academy combined with online support, so learning continues at home and during travel.",
  },
  {
    title: "Parent Access",
    text: "Parents follow their child's program, class schedule, lesson audios, videos, and announcements from their dashboard.",
  },
];

export default function AcademyPage() {
  return (
    <div>
      <section className="bg-purple-950 text-white">
        <div className="max-w-6xl mx-auto px-4 py-16 text-center">
          <p className="text-yellow-400 font-bold tracking-widest text-sm uppercase">Noorul-Huda Academy</p>
          <h1 className="text-4xl md:text-5xl font-extrabold mt-4">
            Tarbiyah and Tahfiz <span className="text-yellow-400">Program (Hybrid)</span>
          </h1>
          <p className="mt-5 text-purple-200 max-w-2xl mx-auto leading-relaxed">
            A school raising children upon the Qur'an, sound character, and
            strong academic foundation.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/register" className="bg-yellow-400 text-purple-950 font-bold px-6 py-3 rounded-full hover:bg-yellow-300 transition">
              Register Your Child
            </Link>
            <a href="https://wa.me/18156901547" target="_blank" rel="noopener noreferrer" className="border-2 border-yellow-400 text-yellow-300 font-bold px-6 py-3 rounded-full hover:bg-purple-900 transition">
              Ask on WhatsApp
            </a>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 py-14">
        <div className="grid gap-6 sm:grid-cols-2">
          {features.map((f) => (
            <article key={f.title} className="bg-white border-l-4 border-yellow-400 rounded-2xl shadow-lg p-6 hover:shadow-2xl transition">
              <h2 className="text-xl font-extrabold text-purple-950">{f.title}</h2>
              <p className="text-gray-600 text-sm leading-relaxed mt-2">{f.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-purple-100">
        <div className="max-w-6xl mx-auto px-4 py-14 text-center">
          <h2 className="text-3xl font-extrabold text-purple-950">Not Near the Academy?</h2>
          <p className="text-gray-700 mt-3">Join e-Tahfiz online from anywhere, or support our work through the Foundation.</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link href="/e-tahfiz" className="bg-purple-950 text-yellow-300 font-bold px-6 py-3 rounded-full hover:bg-purple-800 transition">
              e-Tahfiz Online
            </Link>
            <Link href="/foundation" className="bg-yellow-400 text-purple-950 font-bold px-6 py-3 rounded-full hover:bg-yellow-300 transition">
              Ummah Support Foundation
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
