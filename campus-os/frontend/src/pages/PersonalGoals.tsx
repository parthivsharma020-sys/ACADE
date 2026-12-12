import { useState } from "react";
import { Target, Plus, Lock } from "lucide-react";
import { goals as initialGoals } from "../store/demoData";
import type { Goal } from "../types";
import toast from "react-hot-toast";

export default function PersonalGoals() {
  const [goals, setGoals] = useState(initialGoals);
  const [title, setTitle] = useState(""); const [target, setTarget] = useState(""); const [current, setCurrent] = useState(""); const [unit, setUnit] = useState(""); const [cat, setCat] = useState("Academic");

  function add() {
    if (!title || !target) return;
    setGoals(prev => [...prev, { id: `g${Date.now()}`, title, targetValue: +target, currentValue: +current||0, unit, deadline: "2027-06-01", category: cat, private: true }]);
    setTitle(""); setTarget(""); setCurrent(""); setUnit("");
    toast.success("Private goal added!");
  }

  return (
    <div className="fade-in-up" style={{ maxWidth: 900 }}>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 style={{ fontSize: 20, fontWeight: 700, color: "#f1f5f9" }}>My Private Benchmark</h2>
          <p style={{ fontSize: 13, color: "#64748b" }}>Visible only to you � Never shared � Stored securely</p>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg" style={{ background: "rgba(124,58,237,0.1)", border: "1px solid rgba(124,58,237,0.2)" }}>
          <Lock size={12} style={{ color: "#a78bfa" }} />
          <span style={{ fontSize: 12, color: "#a78bfa", fontWeight: 600 }}>Private Mode</span>
        </div>
      </div>
      <div className="stat-card mb-5 flex gap-3 flex-wrap">
        <input className="input-dark" style={{ flex: 2, minWidth: 160 }} placeholder="Goal title..." value={title} onChange={e => setTitle(e.target.value)} />
        <input className="input-dark" type="number" style={{ flex: 1, minWidth: 80 }} placeholder="Target" value={target} onChange={e => setTarget(e.target.value)} />
        <input className="input-dark" type="number" style={{ flex: 1, minWidth: 80 }} placeholder="Current" value={current} onChange={e => setCurrent(e.target.value)} />
        <input className="input-dark" style={{ flex: 1, minWidth: 80 }} placeholder="Unit" value={unit} onChange={e => setUnit(e.target.value)} />
        <button onClick={add} className="btn-primary flex items-center gap-1" style={{ padding: "8px 14px" }}><Plus size={14} /> Add</button>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 16 }}>
        {goals.map(g => {
          const pct = Math.min(Math.round((g.currentValue / g.targetValue) * 100), 100);
          return (
            <div key={g.id} className="stat-card">
              <div className="flex items-center gap-2 mb-3">
                <Target size={14} style={{ color: "#7c3aed" }} />
                <span style={{ fontSize: 13, fontWeight: 700, color: "#f1f5f9" }}>{g.title}</span>
                <Lock size={11} style={{ color: "#475569", marginLeft: "auto" }} />
              </div>
              <div style={{ fontSize: 28, fontWeight: 800, color: "#a78bfa", marginBottom: 4 }}>{pct}%</div>
              <div style={{ fontSize: 12, color: "#64748b", marginBottom: 8 }}>{g.currentValue} / {g.targetValue} {g.unit}</div>
              <div className="progress-bar"><div className="progress-fill" style={{ width: `${pct}%` }} /></div>
              <div style={{ fontSize: 11, color: "#475569", marginTop: 6 }}>Deadline: {g.deadline} � {g.category}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
