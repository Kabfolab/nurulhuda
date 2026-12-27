"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"

export default function Signup(){
  const router = useRouter()

  useEffect(() => {
    const params = window.location.search
    const t = setTimeout(() => router.replace(`/register${params}`), 1400)
    return () => clearTimeout(t)
  }, [router])

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg,#6d28d9,#7c3aed,#5b21b6)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: 16,
      fontFamily: "system-ui, sans-serif",
    }}>
      <div style={{
        width: "100%",
        maxWidth: 420,
        background: "#fff",
        borderRadius: 28,
        boxShadow: "0 32px 80px rgba(0,0,0,0.35)",
        padding: 32,
        textAlign: "center",
      }}>
        <div style={{
          width: 56, height: 56, margin: "0 auto",
          borderRadius: 16, background: "#facc15", color: "#5b21b6",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 24, fontWeight: 900,
        }}>ن</div>

        <h2 style={{ fontSize: 24, fontWeight: 900, color: "#1e1b4b", margin: "16px 0 8px" }}>
          Create Your Account
        </h2>
        <p style={{ color: "#475569", fontSize: 14, margin: 0 }}>
          Registration and account creation are now in one place.
          Taking you to Register...
        </p>

        <div style={{
          width: 36, height: 36, margin: "24px auto 0",
          borderRadius: "50%",
          border: "4px solid #ede9fe",
          borderTopColor: "#facc15",
          animation: "spin 0.8s linear infinite",
        }} />
        <style>{`@keyframes spin { to { transform: rotate(360deg) } }`}</style>

        <a href="/register" style={{
          display: "block", marginTop: 24, height: 48, lineHeight: "48px",
          borderRadius: 12, background: "#facc15", color: "#5b21b6",
          fontWeight: 900, textDecoration: "none",
        }}>
          Go to Register Now
        </a>

        <p style={{ color: "#475569", fontSize: 14, marginTop: 16 }}>
          Have account? <a href="/login" style={{ color: "#6d28d9", fontWeight: 900 }}>Log in</a>
        </p>
      </div>
    </div>
  )
}
