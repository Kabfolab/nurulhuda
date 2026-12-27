"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

export default function RegisterPage() {
  const [form, setForm] = useState({
    program: "Noorul-Hudaa Academy",
    studentName: "",
    age: "",
    gender: "Male",
    parentName: "",
    phone: "",
    email: "",
    password: "",
    location: "",
    recitationLevel: "Can recite fluently",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "saving" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  function update(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("saving");
    setErrorMsg("");
    const supabase = createClient();

    const { error: authError } = await supabase.auth.signUp({
      email: form.email.trim(),
      password: form.password,
      options: { data: { full_name: form.parentName } },
    });

    if (authError && !authError.message.toLowerCase().includes("already")) {
      console.error(authError);
      setErrorMsg(authError.message);
      setStatus("error");
      return;
    }

    const { error } = await supabase.from("registrations").insert({
      program: form.program,
      student_name: form.studentName,
      age: Number(form.age),
      gender: form.gender,
      parent_name: form.parentName,
      phone: form.phone,
      email: form.email.trim(),
      location: form.location,
      recitation_level: form.recitationLevel,
      message: form.message || null,
    });

    if (error) {
      console.error(error);
      setErrorMsg("Could not save registration. Please try again or WhatsApp us directly.");
      setStatus("error");
      return;
    }

    setStatus("success");
    const text = [
      "Assalamu alaikum, I just registered on the website.",
      `Program: ${form.program}`,
      `Student: ${form.studentName}, Age ${form.age}, ${form.gender}`,
      `Parent/Guardian: ${form.parentName}`,
      `Phone/WhatsApp: ${form.phone}`,
      `Location: ${form.location}`,
    ].join("\n");
    window.open(`https://wa.me/18156901547?text=${encodeURIComponent(text)}`, "_blank");
  }

  const input = "w-full border border-purple-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-yellow-400 focus:ring-2 focus:ring-yellow-200 bg-white";
  const label = "block text-sm font-bold text-purple-950 mb-1.5";

  return (
    <div>
      <section className="bg-purple-950 text-white">
        <div className="max-w-6xl mx-auto px-4 py-14 text-center">
          <p className="text-yellow-400 font-bold tracking-widest text-sm uppercase">Registration</p>
          <h1 className="text-4xl md:text-5xl font-extrabold mt-4">
            Register <span className="text-yellow-400">Now</span>
          </h1>
          <p className="mt-4 text-purple-200 max-w-2xl mx-auto">
            Academy school in Osogbo (ages 10+) or free weekend e-Tahfiz
            online. Fill form, we save your registration and notify on
            WhatsApp.
          </p>
        </div>
      </section>

      <section className="max-w-3xl mx-auto px-4 py-12">
        {status === "success" ? (
          <div className="bg-purple-100 border-t-4 border-yellow-400 rounded-2xl p-8 text-center">
            <h2 className="text-2xl font-extrabold text-purple-950">Registration Received</h2>
            <p className="text-gray-700 mt-3">
              Jazakumullahu khayran. We will contact you on WhatsApp for
              assessment and next steps, in shaa Allah.
            </p>
            <p className="text-gray-700 mt-2">
              You can now log in to your dashboard with your email and password.
            </p>
            <a href="/login" className="inline-block mt-5 bg-yellow-400 text-purple-950 font-extrabold px-6 py-3 rounded-full">
              Go to Login
            </a>
          </div>
        ) : (
          <form onSubmit={submit} className="bg-white border-t-4 border-yellow-400 rounded-2xl shadow-lg p-6 md:p-8 grid gap-5 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label className={label}>Program</label>
              <select name="program" value={form.program} onChange={update} className={input} required>
                <option>Noorul-Hudaa Academy</option>
                <option>e-Tahfiz Program (Online Weekend)</option>
              </select>
            </div>
            <div>
              <label className={label}>Student Full Name</label>
              <input name="studentName" value={form.studentName} onChange={update} className={input} required placeholder="Student name" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className={label}>Age</label>
                <input name="age" type="number" min="5" max="80" value={form.age} onChange={update} className={input} required placeholder="10" />
              </div>
              <div>
                <label className={label}>Gender</label>
                <select name="gender" value={form.gender} onChange={update} className={input}>
                  <option>Male</option>
                  <option>Female</option>
                </select>
              </div>
            </div>
            <div>
              <label className={label}>Parent / Guardian Name</label>
              <input name="parentName" value={form.parentName} onChange={update} className={input} required placeholder="Parent name, or Self if adult" />
            </div>
            <div>
              <label className={label}>Phone / WhatsApp</label>
              <input name="phone" type="tel" value={form.phone} onChange={update} className={input} required placeholder="+234..." />
            </div>
            <div>
              <label className={label}>Email</label>
              <input name="email" type="email" value={form.email} onChange={update} className={input} required placeholder="you@email.com" />
            </div>
            <div>
              <label className={label}>Create Password for Dashboard</label>
              <input name="password" type="password" minLength={6} value={form.password} onChange={update} className={input} required placeholder="At least 6 characters" />
            </div>
            <div className="sm:col-span-2">
              <label className={label}>Location (City, Country)</label>
              <input name="location" value={form.location} onChange={update} className={input} required placeholder="Osogbo, Nigeria" />
            </div>
            <div className="sm:col-span-2">
              <label className={label}>Qur'an Recitation Level</label>
              <select name="recitationLevel" value={form.recitationLevel} onChange={update} className={input}>
                <option>Can recite fluently</option>
                <option>Can recite with some mistakes</option>
                <option>Still learning to recite</option>
                <option>Already memorised some Juz</option>
                <option>Hafiz/Hafizah, want revision or Ijazah</option>
              </select>
            </div>
            <div className="sm:col-span-2">
              <label className={label}>Message (optional)</label>
              <textarea name="message" value={form.message} onChange={update} className={input} rows={3} placeholder="Anything we should know?" />
            </div>
            {status === "error" && (
              <p className="sm:col-span-2 bg-red-50 text-red-700 text-sm font-semibold rounded-xl px-4 py-3">
                {errorMsg}
              </p>
            )}
            <button type="submit" disabled={status === "saving"} className="sm:col-span-2 bg-yellow-400 text-purple-950 font-extrabold px-6 py-3.5 rounded-full hover:bg-yellow-300 transition disabled:opacity-60">
              {status === "saving" ? "Saving..." : "Submit Registration"}
            </button>
            <p className="sm:col-span-2 text-center text-xs text-gray-500">
              Prefer direct chat? WhatsApp +1 (815) 690-1547 or call +234 810 511 5986
            </p>
          </form>
        )}
      </section>
    </div>
  );
}
