import Link from "next/link";

const projects = [
  { title: "Food Support", text: "Food packages for widows, orphans, and struggling families in our communities." },
  { title: "Ramadan Iftar", text: "Daily iftar meals and Ramadan food packs for fasting families." },
  { title: "Qurbaani", text: "Qurbaani sacrifice and meat distribution to the needy during Eid al-Adha." },
  { title: "Zakat Distribution", text: "Your Zakat delivered to eligible recipients with care and accountability." },
  { title: "Mosque Construction", text: "Building and renovating mosques where communities have no place to pray." },
  { title: "School Construction", text: "Classrooms and learning facilities for Qur'an and Islamic education." },
  { title: "Wells and Boreholes", text: "Clean water projects, sadaqah jariyah for you and your loved ones." },
  { title: "Orphan and Student Support", text: "Scholarships and support for orphans and disadvantaged Tahfiz students." },
];

const steps = [
  { title: "1. Choose a Project", text: "Pick food, water, Zakat, Qurbaani, construction, or general sadaqah." },
  { title: "2. Message Us", text: "Chat on WhatsApp, tell us project and amount, we send payment details." },
  { title: "3. Send Your Donation", text: "Transfer and send receipt on WhatsApp for confirmation." },
  { title: "4. Receive Updates", text: "Photos and reports when your project is completed, in shaa Allah." },
];

export default function UmmahSupportFoundationPage() {
  return (
    <div>
      <section className="bg-purple-950 text-white">
        <div className="max-w-6xl mx-auto px-4 py-16 text-center">
          <p className="text-yellow-400 font-bold tracking-widest text-sm uppercase">Noorul-Hudaa Ummah Support Foundation</p>
          <h1 className="text-4xl md:text-5xl font-extrabold mt-4 leading-tight">
            Serving the Ummah, <span className="text-yellow-400">Seeking Allah's Pleasure</span>
          </h1>
          <p className="mt-5 text-purple-200 max-w-2xl mx-auto leading-relaxed">
            Ummah Support Foundation delivers food support, clean water,
            mosques, schools, Zakat and Qurbaani projects for communities in
            need. Your sadaqah, delivered with amanah.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href="https://wa.me/18156901547?text=Assalamu%20alaikum%2C%20I%20want%20to%20donate%20to%20Ummah%20Support%20Foundation" target="_blank" rel="noopener noreferrer" className="bg-yellow-400 text-purple-950 font-bold px-6 py-3 rounded-full hover:bg-yellow-300 transition">Donate via WhatsApp</a>
            <Link href="/gallery" className="border-2 border-yellow-400 text-yellow-300 font-bold px-6 py-3 rounded-full hover:bg-purple-900 transition">See Project Gallery</Link>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 py-14">
        <h2 className="text-3xl font-extrabold text-purple-950 text-center">
          Ummah Support Foundation <span className="text-yellow-500">Projects</span>
        </h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 mt-10">
          {projects.map((p) => (
            <article key={p.title} className="bg-white border-t-4 border-yellow-400 rounded-2xl shadow-lg p-6 flex flex-col hover:shadow-2xl hover:-translate-y-1 transition">
              <h3 className="font-extrabold text-purple-950">{p.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed mt-2 flex-1">{p.text}</p>
              <a href={`https://wa.me/18156901547?text=${encodeURIComponent(`Assalamu alaikum, I want to donate to Ummah Support Foundation - ${p.title}`)}`} target="_blank" rel="noopener noreferrer" className="mt-4 text-purple-900 font-bold text-sm underline decoration-yellow-400 decoration-2">
                Donate to this project
              </a>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-purple-950 text-white">
        <div className="max-w-6xl mx-auto px-4 py-14">
          <h2 className="text-3xl font-extrabold text-center">How to <span className="text-yellow-400">Donate</span></h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 mt-10">
            {steps.map((s) => (
              <article key={s.title} className="bg-purple-900 border-t-4 border-yellow-400 rounded-2xl p-6">
                <h3 className="font-extrabold text-yellow-300">{s.title}</h3>
                <p className="text-purple-200 text-sm leading-relaxed mt-2">{s.text}</p>
              </article>
            ))}
          </div>
          <p className="text-center text-purple-200 text-sm mt-8">
            Zakat, sadaqah, and sadaqah jariyah accepted by Ummah Support
            Foundation. Specify Zakat when donating so it goes only to
            eligible recipients.
          </p>
        </div>
      </section>

      <section className="bg-yellow-400">
        <div className="max-w-6xl mx-auto px-4 py-14 text-center">
          <h2 className="text-3xl font-extrabold text-purple-950">Give Sadaqah Jariyah Today</h2>
          <p className="text-purple-950 mt-3 max-w-2xl mx-auto">
            A well, a mosque, a student memorising Qur'an through Ummah
            Support Foundation. Reward that continues after you.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <a href="https://wa.me/18156901547?text=Assalamu%20alaikum%2C%20I%20want%20to%20give%20sadaqah%20jariyah%20through%20Ummah%20Support%20Foundation" target="_blank" rel="noopener noreferrer" className="bg-purple-950 text-yellow-300 font-bold px-6 py-3 rounded-full hover:bg-purple-800 transition">Donate on WhatsApp</a>
            <a href="mailto:academynoorulhudaa@gmail.com" className="border-2 border-purple-950 text-purple-950 font-bold px-6 py-3 rounded-full hover:bg-yellow-300 transition">Email Us</a>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 py-14 text-center">
        <h2 className="text-3xl font-extrabold text-purple-950">Explore More</h2>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link href="/academy" className="bg-purple-950 text-yellow-300 font-bold px-6 py-3 rounded-full hover:bg-purple-800 transition">Academy School</Link>
          <Link href="/e-tahfiz" className="bg-yellow-400 text-purple-950 font-bold px-6 py-3 rounded-full hover:bg-yellow-300 transition">Free e-Tahfiz Online</Link>
        </div>
      </section>
    </div>
  );
}
