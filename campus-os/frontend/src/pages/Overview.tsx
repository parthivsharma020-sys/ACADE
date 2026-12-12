import { useState } from 'react';
import { Sparkles, TrendingUp, BookOpen, CalendarCheck, Wallet, Clock, Trophy, Target, Zap, ChevronRight, AlertCircle, CheckCircle, Play } from 'lucide-react';
import { RadialBarChart, RadialBar, ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from 'recharts';
import { subjects, tasks, expenses, achievements, goals, events, calculateSGPA, getAttendancePct, getTotalExpenses, monthlyBudget, timeEntries } from '../store/demoData';
import type { Page } from '../App';

interface Props { onNavigate: (p: Page) => void; }

export default function Overview({ onNavigate }: Props) {
  const [briefingPlaying, setBriefingPlaying] = useState(false);
  const sgpa = calculateSGPA(subjects);
  const totalExp = getTotalExpenses(expenses);
  const expPct = Math.round((totalExp / monthlyBudget) * 100);
  const pendingTasks = tasks.filter(t => t.status !== 'done').length;
  const totalStudyMin = timeEntries.filter(t => t.category === 'Self-study' || t.category === 'College').reduce((s, t) => s + t.duration, 0);
  const lowAttSubjects = subjects.filter(s => getAttendancePct(s) < 75);
  const upcomingExams = events.filter(e => e.type === 'Exam');
  const overdueItems = tasks.filter(t => t.status !== 'done' && new Date(t.dueDate) < new Date());

  const expCategories = expenses.reduce((acc: any, e) => {
    acc[e.category] = (acc[e.category] || 0) + e.amount;
    return acc;
  }, {});
  const expChartData = Object.entries(expCategories).map(([name, value]) => ({ name, value }));
  const COLORS = ['#7c3aed', '#06b6d4', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];

  const subjectPerf = subjects.map(s => ({
    name: s.code,
    performance: Math.round((s.marks.total / s.marks.max) * 100),
    fill: s.color
  }));

  return (
    <div className="fade-in-up" style={{ maxWidth: 1200 }}>
      {/* Hero */}
      <div className="gradient-border rounded-2xl p-6 mb-6" style={{ background: 'linear-gradient(135deg, rgba(124,58,237,0.1), rgba(6,182,212,0.05))' }}>
        <div className="flex items-start justify-between">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span style={{ fontSize: 24 }}>👋</span>
              <h1 style={{ fontSize: 22, fontWeight: 700, color: '#f1f5f9' }}>Good morning, Aryan!</h1>
            </div>
            <p className="gradient-text" style={{ fontSize: 15, fontWeight: 600, marginBottom: 8 }}>
              Your campus life, intelligently connected.
            </p>
            <p style={{ fontSize: 13, color: '#64748b', maxWidth: 500 }}>
              You have <strong style={{ color: '#fcd34d' }}>{pendingTasks} pending tasks</strong>, a{' '}
              <strong style={{ color: '#fca5a5' }}>DBMS exam in 2 days</strong>, and your monthly budget is{' '}
              <strong style={{ color: expPct > 80 ? '#fca5a5' : '#6ee7b7' }}>{expPct}% utilized</strong>.
            </p>
            <div className="flex items-center gap-3 mt-4">
              <button onClick={() => onNavigate('recovery')} className="btn-primary flex items-center gap-2">
                <Sparkles size={14} /> Activate AI Agent
              </button>
              <button
                onClick={() => { setBriefingPlaying(!briefingPlaying); }}
                className="btn-secondary flex items-center gap-2"
              >
                <Play size={13} /> {briefingPlaying ? 'Playing...' : 'Daily Briefing'}
                {briefingPlaying && (
                  <div className="waveform" style={{ height: 16 }}>
                    <span /><span /><span /><span /><span />
                  </div>
                )}
              </button>
            </div>
          </div>
          <div className="text-right">
            <div style={{ fontSize: 48, fontWeight: 800 }} className="gradient-text">{sgpa}</div>
            <div style={{ fontSize: 12, color: '#64748b' }}>Current SGPA</div>
            <div style={{ fontSize: 20, fontWeight: 700, color: '#f1f5f9', marginTop: 8 }}>8.4</div>
            <div style={{ fontSize: 12, color: '#64748b' }}>CGPA</div>
          </div>
        </div>

        {/* Alert strip */}
        {(overdueItems.length > 0 || lowAttSubjects.length > 0) && (
          <div className="flex items-center gap-2 mt-4 p-3 rounded-xl" style={{ background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.2)' }}>
            <AlertCircle size={14} style={{ color: '#fca5a5', flexShrink: 0 }} />
            <span style={{ fontSize: 12, color: '#fca5a5' }}>
              {overdueItems.length > 0 && `${overdueItems.length} overdue task${overdueItems.length > 1 ? 's' : ''} need immediate attention. `}
              {lowAttSubjects.length > 0 && `Attendance below 75% in ${lowAttSubjects.map(s => s.code).join(', ')}.`}
            </span>
            <button onClick={() => onNavigate('recovery')} className="ml-auto text-xs" style={{ color: '#a78bfa', fontWeight: 600 }}>Fix with AI →</button>
          </div>
        )}
      </div>

      {/* Stats Row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 16, marginBottom: 20 }}>
        {[
          { label: 'SGPA', value: sgpa, icon: TrendingUp, color: '#7c3aed', sub: 'This semester', page: 'academics' as Page },
          { label: 'Pending Tasks', value: pendingTasks, icon: CalendarCheck, color: '#f59e0b', sub: `${overdueItems.length} overdue`, page: 'tasks' as Page },
          { label: 'Monthly Spent', value: `₹${totalExp.toLocaleString()}`, icon: Wallet, color: expPct > 80 ? '#ef4444' : '#10b981', sub: `${expPct}% of ₹${monthlyBudget.toLocaleString()}`, page: 'expenses' as Page },
          { label: 'Study Hours', value: `${Math.round(totalStudyMin / 60)}h`, icon: Clock, color: '#06b6d4', sub: 'Last 7 days', page: 'time' as Page },
        ].map(({ label, value, icon: Icon, color, sub, page }) => (
          <button key={label} onClick={() => onNavigate(page)} className="stat-card text-left" style={{ cursor: 'pointer' }}>
            <div className="flex items-center justify-between mb-3">
              <span style={{ fontSize: 12, color: '#64748b', fontWeight: 500 }}>{label}</span>
              <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: `${color}20` }}>
                <Icon size={15} style={{ color }} />
              </div>
            </div>
            <div style={{ fontSize: 24, fontWeight: 700, color: '#f1f5f9' }}>{value}</div>
            <div style={{ fontSize: 11, color: '#475569', marginTop: 4 }}>{sub}</div>
          </button>
        ))}
      </div>

      {/* Main Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 16, marginBottom: 20 }}>

        {/* Academic Performance */}
        <div className="stat-card" style={{ gridColumn: 'span 2' }}>
          <div className="flex items-center justify-between mb-4">
            <div style={{ fontSize: 13, fontWeight: 700, color: '#f1f5f9' }}>Academic Performance</div>
            <button onClick={() => onNavigate('academics')} style={{ fontSize: 11, color: '#7c3aed' }}>View all →</button>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {subjects.map(s => {
              const pct = Math.round((s.marks.total / s.marks.max) * 100);
              const att = getAttendancePct(s);
              return (
                <div key={s.id}>
                  <div className="flex items-center justify-between mb-1">
                    <span style={{ fontSize: 12, color: '#94a3b8' }}>{s.name}</span>
                    <div className="flex items-center gap-3">
                      <span className={`badge ${att < 75 ? 'badge-red' : 'badge-green'}`}>{att}% att</span>
                      <span style={{ fontSize: 12, fontWeight: 700, color: pct >= 80 ? '#6ee7b7' : pct >= 60 ? '#fcd34d' : '#fca5a5' }}>{pct}%</span>
                    </div>
                  </div>
                  <div className="progress-bar">
                    <div className="progress-fill" style={{ width: `${pct}%`, background: pct >= 80 ? 'linear-gradient(90deg,#10b981,#06b6d4)' : pct >= 60 ? 'linear-gradient(90deg,#f59e0b,#f97316)' : 'linear-gradient(90deg,#ef4444,#f97316)' }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Expense Breakdown */}
        <div className="stat-card">
          <div className="flex items-center justify-between mb-3">
            <div style={{ fontSize: 13, fontWeight: 700, color: '#f1f5f9' }}>Expenses</div>
            <button onClick={() => onNavigate('expenses')} style={{ fontSize: 11, color: '#7c3aed' }}>View all →</button>
          </div>
          <div style={{ height: 140 }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={expChartData} cx="50%" cy="50%" innerRadius={35} outerRadius={60} dataKey="value">
                  {expChartData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                </Pie>
                <Tooltip formatter={(v: any) => [`₹${v}`, '']} contentStyle={{ background: '#111827', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 8, fontSize: 11 }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div style={{ fontSize: 20, fontWeight: 700, textAlign: 'center', color: expPct > 85 ? '#fca5a5' : '#f1f5f9' }}>₹{totalExp.toLocaleString()}</div>
          <div className="progress-bar mt-2">
            <div className="progress-fill" style={{ width: `${expPct}%`, background: expPct > 85 ? 'linear-gradient(90deg,#ef4444,#f97316)' : 'linear-gradient(90deg,#7c3aed,#06b6d4)' }} />
          </div>
          <div style={{ fontSize: 11, color: '#64748b', textAlign: 'center', marginTop: 4 }}>{expPct}% of ₹{monthlyBudget.toLocaleString()} budget</div>
        </div>
      </div>

      {/* Bottom Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 16 }}>

        {/* Today's Schedule */}
        <div className="stat-card">
          <div className="flex items-center justify-between mb-3">
            <div style={{ fontSize: 13, fontWeight: 700, color: '#f1f5f9' }}>Upcoming Events</div>
            <button onClick={() => onNavigate('events')} style={{ fontSize: 11, color: '#7c3aed' }}>View all →</button>
          </div>
          {events.slice(0, 3).map(e => (
            <div key={e.id} className="flex items-start gap-2 mb-3">
              <div className="w-2 h-2 rounded-full mt-1.5 flex-shrink-0" style={{ background: e.type === 'Exam' ? '#ef4444' : e.type === 'Sports' ? '#10b981' : '#7c3aed' }} />
              <div>
                <div style={{ fontSize: 12, fontWeight: 600, color: '#f1f5f9' }}>{e.title}</div>
                <div style={{ fontSize: 11, color: '#64748b' }}>{e.date} · {e.location}</div>
              </div>
              <span className={`badge ml-auto ${e.type === 'Exam' ? 'badge-red' : e.type === 'Sports' ? 'badge-green' : 'badge-violet'}`} style={{ fontSize: 10 }}>{e.type}</span>
            </div>
          ))}
        </div>

        {/* Priority Tasks */}
        <div className="stat-card">
          <div className="flex items-center justify-between mb-3">
            <div style={{ fontSize: 13, fontWeight: 700, color: '#f1f5f9' }}>Priority Tasks</div>
            <button onClick={() => onNavigate('tasks')} style={{ fontSize: 11, color: '#7c3aed' }}>View all →</button>
          </div>
          {tasks.filter(t => t.priority === 'high' && t.status !== 'done').slice(0, 4).map(t => (
            <div key={t.id} className="flex items-center gap-2 mb-2 p-2 rounded-lg" style={{ background: 'rgba(255,255,255,0.02)' }}>
              <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: t.status === 'in_progress' ? '#7c3aed' : '#ef4444' }} />
              <span style={{ fontSize: 12, color: '#e2e8f0', flex: 1 }}>{t.title}</span>
              <span style={{ fontSize: 10, color: '#64748b' }}>{t.dueDate.slice(5)}</span>
            </div>
          ))}
        </div>

        {/* Achievements & Goals */}
        <div className="stat-card">
          <div className="flex items-center justify-between mb-3">
            <div style={{ fontSize: 13, fontWeight: 700, color: '#f1f5f9' }}>Goals Progress</div>
            <button onClick={() => onNavigate('goals')} style={{ fontSize: 11, color: '#7c3aed' }}>View all →</button>
          </div>
          {goals.map(g => {
            const pct = Math.round((g.currentValue / g.targetValue) * 100);
            return (
              <div key={g.id} className="mb-3">
                <div className="flex justify-between mb-1">
                  <span style={{ fontSize: 11, color: '#94a3b8' }}>{g.title}</span>
                  <span style={{ fontSize: 11, fontWeight: 700, color: '#a78bfa' }}>{pct}%</span>
                </div>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: `${pct}%` }} />
                </div>
                <div style={{ fontSize: 10, color: '#475569', marginTop: 2 }}>{g.currentValue} / {g.targetValue} {g.unit}</div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
