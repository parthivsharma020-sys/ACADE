import { useState } from 'react';
import { BookOpen, AlertTriangle, CheckCircle, TrendingUp, Clock, FileText } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, Radar } from 'recharts';
import { subjects, calculateSGPA, getAttendancePct } from '../store/demoData';

export default function Academics() {
  const [activeSubject, setActiveSubject] = useState(subjects[0]);
  const sgpa = calculateSGPA(subjects);

  const chartData = subjects.map(s => ({
    subject: s.code,
    marks: Math.round((s.marks.total / s.marks.max) * 100),
    attendance: getAttendancePct(s),
    fill: s.color,
  }));

  const radarData = subjects.map(s => ({
    subject: s.code,
    score: Math.round((s.marks.total / s.marks.max) * 100),
  }));

  const weakSubjects = subjects.filter(s => (s.marks.total / s.marks.max) * 100 < 70);
  const lowAttendance = subjects.filter(s => getAttendancePct(s) < 75);

  return (
    <div className="fade-in-up" style={{ maxWidth: 1200 }}>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 style={{ fontSize: 20, fontWeight: 700, color: '#f1f5f9' }}>Academic Management</h2>
          <p style={{ fontSize: 13, color: '#64748b' }}>Semester 5 · Computer Engineering · DAIICT</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="stat-card" style={{ padding: '10px 20px', textAlign: 'center' }}>
            <div style={{ fontSize: 24, fontWeight: 800 }} className="gradient-text">{sgpa}</div>
            <div style={{ fontSize: 10, color: '#64748b' }}>SGPA</div>
          </div>
          <div className="stat-card" style={{ padding: '10px 20px', textAlign: 'center' }}>
            <div style={{ fontSize: 24, fontWeight: 800, color: '#f1f5f9' }}>8.4</div>
            <div style={{ fontSize: 10, color: '#64748b' }}>CGPA</div>
          </div>
        </div>
      </div>

      {/* Alerts */}
      {(weakSubjects.length > 0 || lowAttendance.length > 0) && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 20 }}>
          {weakSubjects.length > 0 && (
            <div className="p-3 rounded-xl flex items-start gap-2" style={{ background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.2)' }}>
              <AlertTriangle size={14} style={{ color: '#fca5a5', marginTop: 1 }} />
              <div>
                <div style={{ fontSize: 12, fontWeight: 700, color: '#fca5a5' }}>Low Performance Alert</div>
                <div style={{ fontSize: 11, color: '#94a3b8' }}>Below 70%: {weakSubjects.map(s => s.name).join(', ')}</div>
              </div>
            </div>
          )}
          {lowAttendance.length > 0 && (
            <div className="p-3 rounded-xl flex items-start gap-2" style={{ background: 'rgba(245,158,11,0.08)', border: '1px solid rgba(245,158,11,0.2)' }}>
              <Clock size={14} style={{ color: '#fcd34d', marginTop: 1 }} />
              <div>
                <div style={{ fontSize: 12, fontWeight: 700, color: '#fcd34d' }}>Attendance Warning</div>
                <div style={{ fontSize: 11, color: '#94a3b8' }}>Below 75%: {lowAttendance.map(s => s.code).join(', ')}</div>
              </div>
            </div>
          )}
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 20 }}>
        {/* Marks Chart */}
        <div className="stat-card">
          <div style={{ fontSize: 13, fontWeight: 700, color: '#f1f5f9', marginBottom: 16 }}>Marks Overview (%)</div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={chartData}>
              <XAxis dataKey="subject" tick={{ fontSize: 10, fill: '#64748b' }} />
              <YAxis tick={{ fontSize: 10, fill: '#64748b' }} domain={[0, 100]} />
              <Tooltip formatter={(v: any) => [`${v}%`, 'Score']} contentStyle={{ background: '#111827', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 8, fontSize: 11 }} />
              <Bar dataKey="marks" radius={[4, 4, 0, 0]}>
                {chartData.map((entry, i) => (
                  <rect key={i} fill={entry.fill} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Radar Chart */}
        <div className="stat-card">
          <div style={{ fontSize: 13, fontWeight: 700, color: '#f1f5f9', marginBottom: 16 }}>Performance Radar</div>
          <ResponsiveContainer width="100%" height={200}>
            <RadarChart data={radarData}>
              <PolarGrid stroke="rgba(255,255,255,0.08)" />
              <PolarAngleAxis dataKey="subject" tick={{ fontSize: 10, fill: '#64748b' }} />
              <Radar name="Score" dataKey="score" stroke="#7c3aed" fill="#7c3aed" fillOpacity={0.3} />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Subject Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 12 }}>
        {subjects.map(s => {
          const pct = Math.round((s.marks.total / s.marks.max) * 100);
          const att = getAttendancePct(s);
          const pendingAssignments = s.assignments.filter(a => a.status === 'pending' || a.status === 'overdue');
          return (
            <button
              key={s.id}
              onClick={() => setActiveSubject(s)}
              className="stat-card text-left"
              style={{ cursor: 'pointer', borderColor: activeSubject.id === s.id ? s.color + '60' : undefined }}
            >
              <div className="flex items-center justify-between mb-3">
                <div className="w-2 h-8 rounded-full flex-shrink-0" style={{ background: s.color }} />
                <div style={{ flex: 1, marginLeft: 10 }}>
                  <div style={{ fontSize: 12, fontWeight: 700, color: '#f1f5f9' }}>{s.code}</div>
                  <div style={{ fontSize: 11, color: '#64748b' }}>{s.credits} credits</div>
                </div>
                <span className={`badge ${pct >= 80 ? 'badge-green' : pct >= 60 ? 'badge-amber' : 'badge-red'}`}>{pct}%</span>
              </div>
              <div style={{ fontSize: 12, color: '#94a3b8', marginBottom: 8 }}>{s.name}</div>
              <div className="flex items-center gap-4 mb-3">
                <div>
                  <div style={{ fontSize: 10, color: '#64748b' }}>Internal</div>
                  <div style={{ fontSize: 13, fontWeight: 700, color: '#f1f5f9' }}>{s.marks.internal}</div>
                </div>
                <div>
                  <div style={{ fontSize: 10, color: '#64748b' }}>External</div>
                  <div style={{ fontSize: 13, fontWeight: 700, color: '#f1f5f9' }}>{s.marks.external}</div>
                </div>
                <div>
                  <div style={{ fontSize: 10, color: '#64748b' }}>Attendance</div>
                  <div style={{ fontSize: 13, fontWeight: 700, color: att < 75 ? '#fca5a5' : '#6ee7b7' }}>{att}%</div>
                </div>
              </div>
              <div className="progress-bar mb-2">
                <div className="progress-fill" style={{ width: `${pct}%`, background: `linear-gradient(90deg, ${s.color}, ${s.color}80)` }} />
              </div>
              {pendingAssignments.length > 0 && (
                <div className="flex items-center gap-1 mt-2">
                  <FileText size={11} style={{ color: '#f59e0b' }} />
                  <span style={{ fontSize: 10, color: '#f59e0b' }}>{pendingAssignments.length} assignment{pendingAssignments.length > 1 ? 's' : ''} pending</span>
                </div>
              )}
            </button>
          );
        })}
      </div>

      {/* Assignments */}
      <div className="stat-card mt-4">
        <div style={{ fontSize: 13, fontWeight: 700, color: '#f1f5f9', marginBottom: 12 }}>All Assignments</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {subjects.flatMap(s => s.assignments.map(a => ({ ...a, subjectName: s.name, color: s.color }))).map(a => (
            <div key={a.id} className="flex items-center gap-3 p-3 rounded-xl" style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.04)' }}>
              <div className="w-2 h-2 rounded-full" style={{ background: a.status === 'overdue' ? '#ef4444' : a.status === 'submitted' ? '#10b981' : '#f59e0b' }} />
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 12, fontWeight: 600, color: '#f1f5f9' }}>{a.title}</div>
                <div style={{ fontSize: 11, color: '#64748b' }}>{a.subjectName}</div>
              </div>
              <span style={{ fontSize: 11, color: '#64748b' }}>Due: {a.dueDate}</span>
              <span className={`badge ${a.status === 'overdue' ? 'badge-red' : a.status === 'submitted' ? 'badge-green' : 'badge-amber'}`}>{a.status}</span>
              <span className={`badge ${a.priority === 'high' ? 'badge-red' : a.priority === 'medium' ? 'badge-amber' : 'badge-cyan'}`}>{a.priority}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
