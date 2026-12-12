import { useState } from 'react';
import { Play, Square, Clock } from 'lucide-react';
import { PieChart, Pie, Cell, Tooltip, BarChart, Bar, XAxis, YAxis, ResponsiveContainer } from 'recharts';
import { timeEntries } from '../store/demoData';
import toast from 'react-hot-toast';

const CATEGORY_COLORS: Record<string, string> = {
  College: '#7c3aed', 'Self-study': '#06b6d4', Coding: '#10b981', Projects: '#f59e0b',
  Sports: '#ef4444', Entertainment: '#94a3b8', Sleep: '#1e293b', Travel: '#8b5cf6', Social: '#ec4899'
};

export default function TimeIntelligence() {
  const [tracking, setTracking] = useState(false);
  const [activity, setActivity] = useState('');
  const [category, setCategory] = useState('Self-study');
  const [startTime, setStartTime] = useState<Date | null>(null);
  const [elapsed, setElapsed] = useState(0);
  const [timer, setTimer] = useState<any>(null);

  const categoryTotals = Object.entries(
    timeEntries.reduce((acc: any, e) => {
      acc[e.category] = (acc[e.category] || 0) + e.duration;
      return acc;
    }, {})
  ).map(([name, value]) => ({ name, value: value as number, fill: CATEGORY_COLORS[name] || '#64748b' }));

  const dailyData = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, i) => ({
    day,
    study: [120, 90, 150, 60, 180, 240, 90][i],
    entertainment: [30, 90, 45, 120, 60, 90, 180][i],
  }));

  const totalStudy = timeEntries.filter(t => t.category === 'Self-study' || t.category === 'College').reduce((s, t) => s + t.duration, 0);
  const totalEntertainment = timeEntries.filter(t => t.category === 'Entertainment').reduce((s, t) => s + t.duration, 0);

  function startTimer() {
    if (!activity) { toast.error('Enter activity name'); return; }
    setTracking(true);
    setStartTime(new Date());
    setElapsed(0);
    const t = setInterval(() => setElapsed(e => e + 1), 1000);
    setTimer(t);
  }

  function stopTimer() {
    clearInterval(timer);
    setTracking(false);
    const mins = Math.round(elapsed / 60);
    toast.success(`${activity}: ${mins} minutes tracked!`);
    setElapsed(0); setActivity('');
  }

  function fmt(s: number) {
    const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), sec = s % 60;
    return `${h.toString().padStart(2,'0')}:${m.toString().padStart(2,'0')}:${sec.toString().padStart(2,'0')}`;
  }

  return (
    <div className="fade-in-up" style={{ maxWidth: 1100 }}>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 style={{ fontSize: 20, fontWeight: 700, color: '#f1f5f9' }}>Time Intelligence</h2>
          <p style={{ fontSize: 13, color: '#64748b' }}>Voluntary time tracking · No background monitoring</p>
        </div>
        <div className="flex gap-3">
          <div className="stat-card" style={{ padding: '10px 20px', textAlign: 'center' }}>
            <div style={{ fontSize: 20, fontWeight: 800, color: '#7c3aed' }}>{Math.round(totalStudy / 60)}h</div>
            <div style={{ fontSize: 10, color: '#64748b' }}>Study Time</div>
          </div>
          <div className="stat-card" style={{ padding: '10px 20px', textAlign: 'center' }}>
            <div style={{ fontSize: 20, fontWeight: 800, color: '#94a3b8' }}>{Math.round(totalEntertainment / 60)}h</div>
            <div style={{ fontSize: 10, color: '#64748b' }}>Entertainment</div>
          </div>
        </div>
      </div>

      {/* Timer */}
      <div className="stat-card mb-5">
        <div style={{ fontSize: 13, fontWeight: 700, color: '#f1f5f9', marginBottom: 12 }}>Activity Timer</div>
        <div className="flex items-center gap-3 flex-wrap">
          <input className="input-dark" placeholder="Activity name..." style={{ flex: 2, minWidth: 160 }} value={activity} onChange={e => setActivity(e.target.value)} disabled={tracking} />
          <select className="input-dark" style={{ flex: 1, minWidth: 130 }} value={category} onChange={e => setCategory(e.target.value)} disabled={tracking}>
            {Object.keys(CATEGORY_COLORS).map(c => <option key={c} value={c}>{c}</option>)}
          </select>
          {tracking ? (
            <>
              <div style={{ fontSize: 24, fontFamily: 'monospace', color: '#7c3aed', fontWeight: 700, minWidth: 100 }}>{fmt(elapsed)}</div>
              <div className="waveform" style={{ height: 24 }}><span /><span /><span /><span /><span /></div>
              <button onClick={stopTimer} className="btn-secondary flex items-center gap-2">
                <Square size={13} /> Stop
              </button>
            </>
          ) : (
            <button onClick={startTimer} className="btn-primary flex items-center gap-2">
              <Play size={13} /> Start Timer
            </button>
          )}
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 20 }}>
        {/* Distribution Pie */}
        <div className="stat-card">
          <div style={{ fontSize: 13, fontWeight: 700, color: '#f1f5f9', marginBottom: 12 }}>Time Distribution (Last 7 Days)</div>
          <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
            <div style={{ height: 160, width: 160, flexShrink: 0 }}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={categoryTotals} cx="50%" cy="50%" innerRadius={40} outerRadius={70} dataKey="value">
                    {categoryTotals.map((e, i) => <Cell key={i} fill={e.fill} />)}
                  </Pie>
                  <Tooltip formatter={(v: any) => [`${Math.round(v as number / 60)}h ${(v as number) % 60}m`, '']} contentStyle={{ background: '#111827', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 8, fontSize: 11 }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div style={{ flex: 1 }}>
              {categoryTotals.map(c => (
                <div key={c.name} className="flex items-center gap-2 mb-1.5">
                  <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: c.fill }} />
                  <span style={{ fontSize: 11, color: '#94a3b8', flex: 1 }}>{c.name}</span>
                  <span style={{ fontSize: 11, fontWeight: 600, color: '#f1f5f9' }}>{Math.round(c.value / 60)}h</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Daily Bar */}
        <div className="stat-card">
          <div style={{ fontSize: 13, fontWeight: 700, color: '#f1f5f9', marginBottom: 12 }}>Daily Study vs Entertainment (min)</div>
          <ResponsiveContainer width="100%" height={170}>
            <BarChart data={dailyData}>
              <XAxis dataKey="day" tick={{ fontSize: 10, fill: '#64748b' }} />
              <YAxis tick={{ fontSize: 10, fill: '#64748b' }} />
              <Tooltip contentStyle={{ background: '#111827', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 8, fontSize: 11 }} />
              <Bar dataKey="study" fill="#7c3aed" radius={[3, 3, 0, 0]} name="Study" />
              <Bar dataKey="entertainment" fill="#94a3b8" radius={[3, 3, 0, 0]} name="Entertainment" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Activity Log */}
      <div className="stat-card">
        <div style={{ fontSize: 13, fontWeight: 700, color: '#f1f5f9', marginBottom: 12 }}>Recent Activity Log</div>
        {timeEntries.map(e => (
          <div key={e.id} className="flex items-center gap-3 p-3 rounded-xl mb-2" style={{ background: 'rgba(255,255,255,0.02)' }}>
            <div className="w-3 h-3 rounded-full" style={{ background: CATEGORY_COLORS[e.category] || '#64748b' }} />
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 12, fontWeight: 600, color: '#f1f5f9' }}>{e.activity}</div>
              <div style={{ fontSize: 11, color: '#64748b' }}>{e.category} · {e.date}</div>
            </div>
            <div style={{ fontSize: 12, fontWeight: 700, color: '#a78bfa' }}>{e.duration >= 60 ? `${Math.floor(e.duration / 60)}h ${e.duration % 60 ? `${e.duration % 60}m` : ''}` : `${e.duration}m`}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
