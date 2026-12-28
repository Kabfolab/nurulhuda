"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
const supabase = createClient();
const ADMIN_EMAIL = "academynoorulhudaa@gmail.com";

export default function AdminPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [regs, setRegs] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const [form, setForm] = useState({
    announcement: "",
    meet_link_kids: "",
    meet_link_adults: "",
  });

  useEffect(() => {
    async function load() {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return router.push("/login");
      if (user.email !== ADMIN_EMAIL) return router.push("/dashboard");

      const { data: settings } = await supabase
        .from("settings").select("*").eq("id", 1).single();
      if (settings) setForm({
        announcement: settings.announcement || "",
        meet_link_kids: settings.meet_link_kids || "",
        meet_link_adults: settings.meet_link_adults || "",
      });

      const { data } = await supabase
        .from("registrations").select("*")
        .order("created_at", { ascending: false });
      setRegs(data || []);
      setLoading(false);
    }
    load();
  }, [router]);

  async function saveSettings(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true); setMessage("");
    const { error } = await supabase.from("settings").update(form).eq("id", 1);
    setSaving(false);
    setMessage(error ? error.message : "Settings saved. Announcement updated on homepage.");
  }

  async function changeStatus(id: string, status: string) {
    setRegs(regs.map(r => r.id === id ? { ...r, status } : r));
    await supabase.from("registrations").update({ status }).eq("id", id);
  }

  const filtered = regs.filter(r =>
    JSON.stringify(r).toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <main className="p-10 text-center">Loading admin...</main>;

  const input = "w-full border rounded-xl px-4 py-3 bg-white text-black";

  return (
    <main className="min-h-screen bg-[#f7f5ef] px-4 py-10">
      <div className="max-w-5xl mx-auto space-y-8">
        <h1 className="text-3xl font-bold text-[#0b3d2e]">Admin Dashboard</h1>

        <form onSubmit={saveSettings} className="bg-white rounded-2xl shadow p-6 space-y-4">
          <h2 className="text-xl font-bold">Announcement & Class Links</h2>
          <textarea className={input} rows={3} placeholder="Announcement"
            value={form.announcement}
            onChange={e => setForm({ ...form, announcement: e.target.value })} />
          <input className={input} placeholder="Google Meet link - Kids"
            value={form.meet_link_kids}
            onChange={e => setForm({ ...form, meet_link_kids: e.target.value })} />
          <input className={input} placeholder="Google Meet link - Adults"
            value={form.meet_link_adults}
            onChange={e => setForm({ ...form, meet_link_adults: e.target.value })} />
          {message && <p className="text-sm font-medium">{message}</p>}
          <button disabled={saving} className="bg-[#3B0764] text-[#FACC15] px-6 py-3 rounded-xl font-semibold disabled:opacity-50">
            {saving ? "Saving..." : "Save Settings"}
          </button>
        </form>

        <section className="bg-white rounded-2xl shadow p-6 space-y-4">
          <h2 className="text-xl font-bold">Registrations ({filtered.length})</h2>
          <input className={input} placeholder="Search name, phone, program..."
            value={search} onChange={e => setSearch(e.target.value)} />

          {filtered.length === 0 && <p>No registrations found.</p>}

          {filtered.map(r => {
            const phone = String(r.phone || r.whatsapp || "").replace(/\D/g, "");
            return (
              <div key={r.id} className="border rounded-xl p-4 space-y-1">
                <p className="font-bold text-lg">{r.child_name || r.student_name || r.full_name || "Student"}</p>
                <p>Parent: {r.parent_name || "-"}</p>
                <p>Age: {r.age || "-"} | Program: {r.program || r.class_type || r.course || "-"}</p>
                <p>Phone: {r.phone || r.whatsapp || "-"} | Email: {r.email || "-"}</p>
                <p className="text-sm text-gray-500">{new Date(r.created_at).toLocaleString()}</p>
                <div className="flex flex-wrap gap-3 pt-2">
                  <select className="border rounded-lg px-3 py-2"
                    value={r.status || "pending"}
                    onChange={e => changeStatus(r.id, e.target.value)}>
                    <option value="pending">Pending</option>
                    <option value="contacted">Contacted</option>
                    <option value="enrolled">Enrolled</option>
                  </select>
                  {phone && (
                    <a target="_blank" href={`https://wa.me/${phone}`}
                      className="bg-[#FACC15] text-[#3B0764] px-4 py-2 rounded-lg font-semibold">
                      WhatsApp Parent
                    </a>
                  )}
                </div>
              </div>
            );
          })}
        </section>
      </div>
    </main>
  );
}
