import { User, Bell, Shield, Palette, Database } from "lucide-react";
export default function Settings() {
  return (
    <div className="fade-in-up" style={{ maxWidth: 700 }}>
      <h2 style={{ fontSize: 20, fontWeight: 700, color: "#f1f5f9", marginBottom: 6 }}>Settings</h2>
      <p style={{ fontSize: 13, color: "#64748b", marginBottom: 24 }}>Manage your account and preferences</p>
      {[
        { icon: User, title: "Profile", items: ["Name: Aryan Mehta", "Roll: CE21CS047", "College: DAIICT", "Branch: Computer Engineering"] },
        { icon: Palette, title: "Appearance", items: ["Theme: Dark (default)", "Accent: Violet + Cyan"] },
        { icon: Bell, title: "Notifications", items: ["Assignment reminders: ON", "Budget alerts: ON", "Exam countdowns: ON"] },
        { icon: Database, title: "Data & Privacy", items: ["All data stored securely", "Private goals visible only to you", "Delete account: Contact admin"] },
        { icon: Shield, title: "Security", items: ["Authentication: Demo mode (single user)", "AWS: Default credential chain"] },
      ].map(({ icon: Icon, title, items }) => (
        <div key={title} className="stat-card mb-4">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: "rgba(124,58,237,0.15)" }}><Icon size={14} style={{ color: "#7c3aed" }} /></div>
            <span style={{ fontSize: 13, fontWeight: 700, color: "#f1f5f9" }}>{title}</span>
          </div>
          {items.map(i => <div key={i} style={{ fontSize: 12, color: "#94a3b8", marginBottom: 4 }}>� {i}</div>)}
        </div>
      ))}
    </div>
  );
}
