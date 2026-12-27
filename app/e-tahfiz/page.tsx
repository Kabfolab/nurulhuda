import Link from "next/link";

const features = [
  { title: "Free Weekend Classes", text: "No tuition barrier. Weekend sessions designed for students in school and working adults." },
  { title: "Live on Google Meet", text: "Interactive live classes with qualified Qur'an instructors, recitation correction in real time." },
  { title: "Audio and Video Lessons", text: "Lesson recordings and materials available for revision between classes." },
  { title: "Structured Memorisation", text: "Systematic memorisation, revision, and assessment, same standard as the Academy." },
  { title: "Tajweed and Character", text: "Precision in recitation with tarbiyah, akhlaq, and living by the Qur'an." },
  { title: "From Anywhere", text: "Join from any city or country. All you need is internet and commitment." },
];

const steps = [
  { title: "1. Register", text: "Fill the registration form and select e-Tahfiz Program." },
  { title: "2. Assessment", text: "Short recitation assessment so we place you at the right level." },
  { title: "3. Get Class Link", text: "Receive your Google Meet link and class schedule on WhatsApp." },
  { title: "4. Start Memorising", text: "Attend weekend classes, revise with audio and video materials." },
];

export default function ETahfizPage() {
  return (
    <div>
      <section className="bg-purple-950 text-white">
        <div className="max-w-6xl mx-auto px-4 py-16 text-center">
          <p className="text-yellow-400 font-bold tracking-widest text-sm uppercase">e-Tahfiz Program</p>
          <h1 className="text-4xl md:text-5xl font-extrabold mt-4 leading-tight">
            Memorise The Qur'an <span className="text-yellow-400">Online</span>
          </h1>
          <p className="mt-5 text-purple-200 max-w-2xl mx-auto leading-relaxed">
            Free weekend Tahfiz classes via Google Meet, coordinated by
            Dr. Murtadha Ogunsiji. For children, teenagers, and adults,
            anywhere in the world.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-2 text-sm font-bold">
            <span className="bg-yellow-400 text-purple-950 px-4 py-1.5 rounded-full">Free</span>
            <span className="bg-purple-800 text-yellow-300 px-4 py-1.5 rounded-full">Weekend Classes</span>
            <span className="bg-purple-800 text-yellow-300 px-4 py-1.5 rounded-full">Google Meet</span>
            <span className="bg-purple-800 text-yellow-300 px-4 py-1.5 rounded-full">Worldwide</span>
          </div>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/register" className="bg-yellow-400 text-purple-950 font-bold px-6 py-3 rounded-full hover:bg-yellow-300 transition">Register for e-Tahfiz</Link>
            <a href="https://wa.me/18156901547" target="_blank" rel="noopener noreferrer" className="border-2 border-yellow-400 text-yellow-300 font-bold px-6 py-3 rounded-full hover:bg-purple-900 transition">Ask on WhatsApp</a>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 py-14">
        <h2 className="text-3xl font-extrabold text-purple-950 text-center">
          Why <span className="text-yellow-500">e-Tahfiz?</span>
        </h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 mt-10">
          {features.map((f) => (
            <article key={f.title} className="bg-white border-t-4 border-yellow-400 rounded-2xl shadow-lg p-6 hover:shadow-2xl hover:-translate-y-1 transition">
              <h3 className="font-extrabold text-purple-950">{f.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed mt-2">{f.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-purple-950 text-white">
        <div className="max-w-6xl mx-auto px-4 py-14">
          <h2 className="text-3xl font-extrabold text-center">How It <span className="text-yellow-400">Works</span></h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 mt-10">
            {steps.map((s) => (
              <article key={s.title} className="bg-purple-900 border-t-4 border-yellow-400 rounded-2xl p-6">
                <h3 className="font-extrabold text-yellow-300">{s.title}</h3>
                <p className="text-purple-200 text-sm leading-relaxed mt-2">{s.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 py-14 grid gap-10 md:grid-cols-2">
        <div className="bg-purple-100 rounded-2xl p-6">
          <h2 className="text-2xl font-extrabold text-purple-950">Who Can Join?</h2>
          <ul className="mt-4 space-y-3 text-sm text-gray-800">
            <li className="flex gap-3"><span className="text-yellow-500 font-extrabold">✓</span>Children and teenagers outside Osogbo</li>
            <li className="flex gap-3"><span className="text-yellow-500 font-extrabold">✓</span>Adult students who want structured memorisation</li>
            <li className="flex gap-3"><span className="text-yellow-500 font-extrabold">✓</span>Students able to recite the Qur'an, assessment for placement</li>
            <li className="flex gap-3"><span className="text-yellow-500 font-extrabold">✓</span>Anyone with internet access and sincere commitment</li>
          </ul>
        </div>
        <div className="bg-white border-l-4 border-yellow-400 rounded-2xl shadow-lg p-6">
          <p className="text-yellow-600 font-bold text-sm uppercase tracking-widest">Programme Coordinator</p>
          <h2 className="text-2xl font-extrabold text-purple-950 mt-2">Dr. Murtadha Ogunsiji</h2>
          <p className="text-gray-500 text-sm">(Abu Khadeejah)</p>
          <p className="text-gray-700 text-sm leading-relaxed mt-4">
            Certified Hafiz with Ijazah, coordinator of the free weekend
            e-Tahfiz programme, founder of Noorul-Hudaa Academy.
          </p>
        </div>
      </section>

      <section className="bg-yellow-400">
        <div className="max-w-6xl mx-auto px-4 py-14 text-center">
          <h2 className="text-3xl font-extrabold text-purple-950">Join the Next e-Tahfiz Class</h2>
          <p className="text-purple-950 mt-3">Free weekend classes. Register now, we reply on WhatsApp.</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link href="/register" className="bg-purple-950 text-yellow-300 font-bold px-6 py-3 rounded-full hover:bg-purple-800 transition">Register Now</Link>
            <a href="https://wa.me/18156901547" target="_blank" rel="noopener noreferrer" className="border-2 border-purple-950 text-purple-950 font-bold px-6 py-3 rounded-full hover:bg-yellow-300 transition">WhatsApp +1 (815) 690-1547</a>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 py-14 text-center">
        <h2 className="text-3xl font-extrabold text-purple-950">Explore More</h2>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link href="/academy" className="bg-purple-950 text-yellow-300 font-bold px-6 py-3 rounded-full hover:bg-purple-800 transition">Academy School in Osogbo</Link>
          <Link href="/foundation" className="bg-yellow-400 text-purple-950 font-bold px-6 py-3 rounded-full hover:bg-yellow-300 transition">Ummah Support Foundation</Link>
        </div>
      </section>
    </div>
  );
}
