"use client"
import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { createClient } from "@/lib/supabase/client"

type Child = {
  id: string
  program: string
  student_name: string
  age: number
  gender: string
  recitation_level: string
  created_at: string
}

export default function Dashboard(){
  const [room,setRoom]=useState("NoorulHudaa-Quran101")
  const [name,setName]=useState("")
  const [email,setEmail]=useState("")
  const [meetLink,setMeetLink]=useState("")
  const [meetLinkFemale,setMeetLinkFemale]=useState("")
  const [announcement,setAnnouncement]=useState("")
  const [nextClass,setNextClass]=useState("")
  const [children,setChildren]=useState<Child[]>([])
  const [checking,setChecking]=useState(true)
  const router = useRouter()
  const supabase = createClient()

  useEffect(() => {
    async function load(){
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) { router.push("/login"); return }
      setName(user.user_metadata?.full_name || "Parent")
      setEmail(user.email || "")

      const { data } = await supabase.from("settings").select("key,value")
      if (data) {
        const s = Object.fromEntries(data.map(r => [r.key, r.value || ""]))
        setMeetLink(s.meet_link || "")
        setMeetLinkFemale(s.meet_link_female || "")
        setAnnouncement(s.announcement || "")
        setNextClass(s.next_class || "")
      }

      const { data: kids } = await supabase
        .from("registrations")
        .select("id,program,student_name,age,gender,recitation_level,created_at")
        .eq("email", user.email)
        .order("created_at", { ascending: true })
      setChildren(kids || [])
      setChecking(false)
    }
    load()
  }, [])

  async function logout(){
    await supabase.auth.signOut()
    router.push("/login")
  }

  if (checking) return <div className="min-h-screen bg-[#f5f3ff] p-4 text-center font-bold text-[#5b21b6]">Loading...</div>

  return(
    <div className="min-h-screen bg-[#f5f3ff] p-4">
      <div className="max-w-3xl mx-auto pb-10">
        <div className="bg-[#5b21b6] rounded-[24px] p-6 text-white relative overflow-hidden">
          <div className="absolute right-0 top-0 w-64 h-64 bg-[#facc15]/20 rounded-full blur-[60px]"></div>
          <div className="relative flex items-start justify-between gap-3">
            <div>
              <h2 className="text-xl font-black">Assalamu alaikum, {name}</h2>
              <p className="text-sm opacity-80 mt-1">{email}</p>
              <p className="text-sm opacity-80">We welcome your child/ward to memorise The Qur'an and Live By It.</p>
            </div>
            <button onClick={logout} className="bg-[#facc15] text-[#5b21b6] text-xs font-black px-3 py-2 rounded-lg">Log Out</button>
          </div>
        </div>

        {announcement && (
          <div className="bg-[#fef9c3] border-l-4 border-[#facc15] rounded-[16px] p-4 mt-4 text-sm font-semibold text-[#5b21b6]">
            {announcement}
          </div>
        )}

        <div className="bg-white rounded-[20px] shadow p-6 mt-4">
          <div className="flex items-center justify-between gap-3">
            <h3 className="font-black text-[#1e1b4b]">My Children / Students</h3>
            <a href="/register" className="text-xs font-black bg-[#facc15] text-[#5b21b6] px-3 py-2 rounded-lg">+ Add Child</a>
          </div>
          {children.length === 0 ? (
            <p className="text-sm text-slate-600 mt-3">No registration found for this email yet. Register your child with this same email and they will appear here.</p>
          ) : (
            <div className="grid gap-3 sm:grid-cols-2 mt-4">
              {children.map(c => (
                <div key={c.id} className="bg-[#f5f3ff] border-2 border-[#ede9fe] rounded-[16px] p-4">
                  <p className="font-black text-[#1e1b4b]">{c.student_name}</p>
                  <p className="text-sm text-slate-600 mt-1">{c.program}</p>
                  <p className="text-sm text-slate-600">Age {c.age} • {c.gender}</p>
                  <p className="text-sm text-slate-600">{c.recitation_level}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="bg-white rounded-[20px] shadow p-6 mt-4">
          <p className="text-[13px] font-bold text-[#5b21b6]">NEXT CLASS</p>
          <h3 className="text-lg font-black text-[#1e1b4b] mt-1">{nextClass || "Check schedule below"}</h3>
          {meetLink ? (
            <a href={meetLink} target="_blank" rel="noopener noreferrer" className="mt-4 block w-full h-12 leading-[48px] text-center rounded-xl bg-[#facc15] text-[#5b21b6] font-black">Join Google Meet Class</a>
          ) : (
            <p className="mt-4 bg-[#f5f3ff] rounded-xl p-3 text-sm font-semibold text-slate-600">Google Meet link will appear here before class, in shaa Allah.</p>
          )}
          {meetLinkFemale && (
            <a href={meetLinkFemale} target="_blank" rel="noopener noreferrer" className="mt-3 block w-full h-12 leading-[48px] text-center rounded-xl border-2 border-[#5b21b6] text-[#5b21b6] font-black">Female Class Google Meet</a>
          )}
        </div>

        <div className="grid gap-4 sm:grid-cols-2 mt-4">
          <div className="bg-white rounded-[20px] shadow p-6">
            <h3 className="font-black text-[#1e1b4b]">Class Schedule</h3>
            <ul className="text-sm text-slate-600 mt-3 space-y-2">
              <li><b className="text-[#5b21b6]">e-Tahfiz:</b> Weekend online classes</li>
              <li><b className="text-[#5b21b6]">Academy Sat/Sun:</b> 8:00 AM - 2:00 PM</li>
              <li><b className="text-[#5b21b6]">Academy Mon-Wed:</b> 5:00 PM - 7:00 PM</li>
            </ul>
          </div>
          <div className="bg-white rounded-[20px] shadow p-6">
            <h3 className="font-black text-[#1e1b4b]">Lesson Materials</h3>
            <p className="text-sm text-slate-600 mt-3">Audio, video and lesson files from your teacher will appear in Gallery.</p>
            <a href="/gallery" className="mt-4 block text-center rounded-xl bg-[#5b21b6] text-[#facc15] font-black py-3">Open Gallery</a>
          </div>
          <div className="bg-white rounded-[20px] shadow p-6">
            <h3 className="font-black text-[#1e1b4b]">My Progress</h3>
            <p className="text-sm text-slate-600 mt-3">Memorisation progress and teacher remarks coming soon. Parents can follow up on WhatsApp.</p>
            <a href="https://wa.me/18156901547" target="_blank" rel="noopener noreferrer" className="mt-4 block text-center rounded-xl border-2 border-[#facc15] text-[#5b21b6] font-black py-3">WhatsApp Teacher</a>
          </div>
          <div className="bg-white rounded-[20px] shadow p-6">
            <h3 className="font-black text-[#1e1b4b]">Site Class (Backup)</h3>
            <label className="text-[13px] font-bold text-[#5b21b6] block mt-3">Class Room Name</label>
            <input value={room} onChange={e=>setRoom(e.target.value)} className="mt-2 w-full h-12 px-4 rounded-xl border-2 border-[#ede9fe] bg-[#f5f3ff] outline-none text-sm font-bold" />
            <a href={`/class?room=${encodeURIComponent(room)}`} className="mt-3 block w-full h-12 leading-[48px] text-center rounded-xl bg-[#5b21b6] text-white font-black">Join Site Class</a>
          </div>
        </div>
      </div>
    </div>
  )
}
