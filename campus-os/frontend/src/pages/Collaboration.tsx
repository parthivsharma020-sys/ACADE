import { useState } from "react";
import { Users, Send, Copy } from "lucide-react";
import { studyGroups } from "../store/demoData";
import toast from "react-hot-toast";

export default function Collaboration() {
  const [activeGroup, setActiveGroup] = useState(studyGroups[0]);
  const [msg, setMsg] = useState("");
  const [messages, setMessages] = useState(activeGroup.messages);

  function sendMsg() {
    if (!msg.trim()) return;
    setMessages(prev => [...prev, { id: `m${Date.now()}`, sender: "Aryan Mehta", content: msg, timestamp: new Date().toISOString() }]);
    setMsg("");
  }

  return (
    <div className="fade-in-up" style={{ maxWidth: 1100 }}>
      <div className="flex items-center justify-between mb-6">
        <div><h2 style={{ fontSize: 20, fontWeight: 700, color: "#f1f5f9" }}>Student Collaboration</h2>
        <p style={{ fontSize: 13, color: "#64748b" }}>Invite-only study groups � Secure workspace</p></div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "240px 1fr", gap: 16, height: 500 }}>
        <div className="stat-card" style={{ padding: 12 }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: "#64748b", marginBottom: 10 }}>STUDY GROUPS</div>
          {studyGroups.map(g => (
            <button key={g.id} onClick={() => { setActiveGroup(g); setMessages(g.messages); }} className={`sidebar-link ${activeGroup.id === g.id ? "active" : ""}`} style={{ width: "100%", marginBottom: 4 }}>
              <Users size={13} />
              <div style={{ textAlign: "left" }}><div style={{ fontSize: 12, fontWeight: 600 }}>{g.name}</div>
              <div style={{ fontSize: 10, color: "#475569" }}>{g.members.length} members</div></div>
            </button>
          ))}
          <div className="mt-4 p-2 rounded-lg" style={{ background: "rgba(124,58,237,0.1)", border: "1px solid rgba(124,58,237,0.2)" }}>
            <div style={{ fontSize: 10, color: "#a78bfa", fontWeight: 700 }}>INVITE CODE</div>
            <div className="flex items-center gap-2 mt-1">
              <code style={{ fontSize: 11, color: "#f1f5f9" }}>{activeGroup.inviteCode}</code>
              <button onClick={() => { navigator.clipboard.writeText(activeGroup.inviteCode); toast.success("Copied!"); }}><Copy size={11} style={{ color: "#64748b" }} /></button>
            </div>
          </div>
        </div>
        <div className="stat-card flex flex-col" style={{ padding: 0, overflow: "hidden" }}>
          <div style={{ padding: "12px 16px", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
            <div style={{ fontSize: 14, fontWeight: 700, color: "#f1f5f9" }}>{activeGroup.name}</div>
            <div style={{ fontSize: 11, color: "#64748b" }}>{activeGroup.members.join(", ")}</div>
          </div>
          <div style={{ flex: 1, overflowY: "auto", padding: 16 }}>
            {messages.map(m => (
              <div key={m.id} className={`flex gap-2 mb-4 ${m.sender === "Aryan Mehta" ? "flex-row-reverse" : ""}`}>
                <div className="w-7 h-7 rounded-full flex items-center justify-center text-white flex-shrink-0" style={{ background: "linear-gradient(135deg,#7c3aed,#06b6d4)", fontSize: 10, fontWeight: 700 }}>{m.sender.split(" ").map(n=>n[0]).join("")}</div>
                <div style={{ maxWidth: "70%" }}>
                  <div style={{ fontSize: 10, color: "#475569", marginBottom: 2, textAlign: m.sender === "Aryan Mehta" ? "right" : "left" }}>{m.sender}</div>
                  <div className="p-2 rounded-xl" style={{ background: m.sender === "Aryan Mehta" ? "rgba(124,58,237,0.15)" : "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.06)", fontSize: 12, color: "#e2e8f0" }}>{m.content}</div>
                </div>
              </div>
            ))}
          </div>
          <div style={{ padding: 12, borderTop: "1px solid rgba(255,255,255,0.05)", display: "flex", gap: 8 }}>
            <input className="input-dark flex-1" placeholder="Type a message..." value={msg} onChange={e => setMsg(e.target.value)} onKeyDown={e => e.key === "Enter" && sendMsg()} />
            <button onClick={sendMsg} className="btn-primary" style={{ padding: "8px 12px" }}><Send size={13} /></button>
          </div>
        </div>
      </div>
    </div>
  );
}
