import Link from "next/link";

const mission = [
  "Memorise the Noble Qur'an with precision (Tajweed)",
  "Understand and live by its teachings",
  "Cultivate exemplary Islamic character (Akhlaq)",
  "Develop a lifelong relationship with the Qur'an",
  "Become leaders and role models in their communities",
];

const unique = [
  { title: "Authentic Islamic Foundation", text: "Curriculum rooted in the Qur'an and authentic Sunnah." },
  { title: "Complete Gender Segregation", text: "Separate classes and facilities for male and female students, ensuring focus, modesty, and comfort." },
  { title: "Character Before Achievement", text: "We prioritise akhlaq, discipline, and sincerity alongside memorisation." },
  { title: "Experienced Qur'an Instructors", text: "Qualified teachers with ijazah and years of teaching experience." },
  { title: "Ijazah Pathway", text: "Opportunities for advanced students to obtain ijazah in Qur'anic recitation." },
  { title: "Structured Learning", text: "Systematic memorisation, revision, and assessment programme." },
];

const admission = [
  "Open to students aged 10 years and above",
  "Younger students (8+) may be considered after assessment",
  "Ability to recite the Qur'an fluently",
  "Sincere desire to memorise the Qur'an",
  "Parental support and commitment",
];

const schedule = [
  { day: "Saturday", time: "8:00 AM - 2:00 PM" },
  { day: "Sunday", time: "8:00 AM - 2:00 PM" },
  { day: "Monday - Wednesday", time: "5:00 PM - 7:00 PM" },
];

export default function AcademyPage() {
  return (
    <div>
      <section className="bg-purple-950 text-white">
        <div className="max-w-6xl mx-auto px-4 py-16 text-center">
          <p className="text-yellow-400 font-bold tracking-widest text-sm uppercase">Noorul-Hudaa Academy</p>
          <h1 className="text-4xl md:text-5xl font-extrabold mt-4 leading-tight">
            Memorise The Qur'an. <span className="text-yellow-400">Live By It.</span>
          </h1>
          <p className="mt-5 text-purple-200 max-w-2xl mx-auto leading-relaxed">
            Nurturing righteous memorisers of the Noble Qur'an. Tarbiyah and
            Tahfiz Program (Hybrid), classes begin September 1, 2026.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-2 text-sm font-bold">
            <span className="bg-purple-800 text-yellow-300 px-4 py-1.5 rounded-full">Ages 10+</span>
            <span className="bg-purple-800 text-yellow-300 px-4 py-1.5 rounded-full">Online Option Available</span>
            <span className="bg-purple-800 text-yellow-300 px-4 py-1.5 rounded-full">Osogbo, Osun State</span>
          </div>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/register" className="bg-yellow-400 text-purple-950 font-bold px-6 py-3 rounded-full hover:bg-yellow-300 transition">Register Your Child</Link>
            <a href="https://wa.me/18156901547" target="_blank" rel="noopener noreferrer" className="border-2 border-yellow-400 text-yellow-300 font-bold px-6 py-3 rounded-full hover:bg-purple-900 transition">Ask on WhatsApp</a>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 py-14 grid gap-10 md:grid-cols-2">
        <div>
          <h2 className="text-3xl font-extrabold text-purple-950">About the <span className="text-yellow-500">Academy</span></h2>
          <p className="text-gray-700 leading-relaxed mt-4">
            Noorul-Hudaa Academy is dedicated to nurturing righteous huffaz and
            hafizat through structured Qur'anic memorisation and character
            development. Our programme combines memorisation, understanding,
            and application of the Qur'an in daily life.
          </p>
          <p className="text-gray-700 leading-relaxed mt-3">
            Founded upon the Qur'an and authentic Sunnah, we provide an
            environment where students develop a deep love for the Book of
            Allah while acquiring the discipline, manners, and leadership
            qualities needed to benefit the Ummah.
          </p>
        </div>
        <div className="bg-purple-100 rounded-2xl p-6">
          <h2 className="text-2xl font-extrabold text-purple-950">Our Mission</h2>
          <ul className="mt-4 space-y-3">
            {mission.map((m) => (
              <li key={m} className="flex gap-3 text-gray-800 text-sm leading-relaxed">
                <span className="text-yellow-500 font-extrabold">✓</span>{m}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-purple-950 text-white">
        <div className="max-w-6xl mx-auto px-4 py-14">
          <h2 className="text-3xl font-extrabold text-center">What Makes Us <span className="text-yellow-400">Unique</span></h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 mt-10">
            {unique.map((u) => (
              <article key={u.title} className="bg-purple-900 border-t-4 border-yellow-400 rounded-2xl p-6 hover:bg-purple-800 transition">
                <h3 className="font-extrabold text-yellow-300">{u.title}</h3>
                <p className="text-purple-200 text-sm leading-relaxed mt-2">{u.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 py-14 grid gap-10 md:grid-cols-2">
        <div className="bg-white border-l-4 border-yellow-400 rounded-2xl shadow-lg p-6">
          <p className="text-yellow-600 font-bold text-sm uppercase tracking-widest">Meet the Founder</p>
          <h2 className="text-2xl font-extrabold text-purple-950 mt-2">Dr. Murtadha Ogunsiji</h2>
          <p className="text-gray-500 text-sm">(Abu Khadeejah)</p>
          <p className="text-gray-700 text-sm leading-relaxed mt-4">
            Certified Hafiz of the Qur'an with Ijazah, experienced Qur'an
            instructor and mentor, former Imam at the Islamic Center of
            DeKalb, Illinois, USA. Passionate about raising a generation
            connected to the Qur'an.
          </p>
          <a href="https://mogunsiji.github.io/" target="_blank" rel="noopener noreferrer" className="inline-block mt-4 text-purple-900 font-bold underline decoration-yellow-400 decoration-2">
            mogunsiji.github.io
          </a>
        </div>

        <div className="bg-white border-l-4 border-purple-900 rounded-2xl shadow-lg p-6">
          <h2 className="text-2xl font-extrabold text-purple-950">Admission Requirements</h2>
          <ul className="mt-4 space-y-3">
            {admission.map((a) => (
              <li key={a} className="flex gap-3 text-gray-800 text-sm leading-relaxed">
                <span className="text-yellow-500 font-extrabold">✓</span>{a}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 pb-14 grid gap-10 md:grid-cols-2">
        <div>
          <h2 className="text-3xl font-extrabold text-purple-950">Class <span className="text-yellow-500">Schedule</span></h2>
          <div className="mt-6 overflow-hidden rounded-2xl shadow-lg">
            {schedule.map((s, i) => (
              <div key={s.day} className={`flex justify-between px-5 py-4 font-semibold ${i % 2 === 0 ? "bg-purple-950 text-white" : "bg-yellow-400 text-purple-950"}`}>
                <span>{s.day}</span><span>{s.time}</span>
              </div>
            ))}
          </div>
          <p className="text-gray-600 text-sm mt-3">Online option available for students outside Osogbo.</p>
        </div>

        <div>
          <h2 className="text-3xl font-extrabold text-purple-950">Dress <span className="text-yellow-500">Code</span></h2>
          <div className="mt-6 space-y-4">
            <div className="bg-purple-100 rounded-2xl p-5">
              <h3 className="font-extrabold text-purple-950">Male Students</h3>
              <p className="text-gray-700 text-sm mt-1">White or navy-blue jalabiyyah with white cap.</p>
            </div>
            <div className="bg-purple-100 rounded-2xl p-5">
              <h3 className="font-extrabold text-purple-950">Female Students</h3>
              <p className="text-gray-700 text-sm mt-1">
                Ages 14 and above: ankle-length black or navy-blue khimar.
                Under 14: modest hijab reaching at least the knees.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-yellow-400">
        <div className="max-w-6xl mx-auto px-4 py-14 text-center">
          <h2 className="text-3xl font-extrabold text-purple-950">Tuition and Scholarships</h2>
          <p className="text-purple-950 max-w-2xl mx-auto mt-3 leading-relaxed">
            Affordable tuition, with scholarship opportunities available for
            orphans and disadvantaged students.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link href="/register" className="bg-purple-950 text-yellow-300 font-bold px-6 py-3 rounded-full hover:bg-purple-800 transition">Apply Now</Link>
            <a href="tel:+2348105115986" className="border-2 border-purple-950 text-purple-950 font-bold px-6 py-3 rounded-full hover:bg-yellow-300 transition">Call +234 810 511 5986</a>
          </div>
          <p className="text-purple-900 text-sm mt-5">
            I.S. Adebayo Memorial Mosque, Ataoja Estate, Osogbo, Osun State |
            academynoorulhudaa@gmail.com
          </p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 py-14 text-center">
        <h2 className="text-3xl font-extrabold text-purple-950">Explore More</h2>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link href="/e-tahfiz" className="bg-purple-950 text-yellow-300 font-bold px-6 py-3 rounded-full hover:bg-purple-800 transition">e-Tahfiz Online</Link>
          <Link href="/foundation" className="bg-yellow-400 text-purple-950 font-bold px-6 py-3 rounded-full hover:bg-yellow-300 transition">Ummah Support Foundation</Link>
        </div>
      </section>
    </div>
  );
}
