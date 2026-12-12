import { useState } from 'react';
import { Trophy, Upload, CheckCircle, Star, Plus } from 'lucide-react';
import { achievements as initialAchievements } from '../store/demoData';
import type { Achievement } from '../types';
import toast from 'react-hot-toast';

const CATEGORIES = ['Certification', 'Hackathon', 'Coding', 'Sports', 'Academic', 'Workshop', 'Internship', 'Other'];
const CATEGORY_ICONS: Record<string, string> = {
  Certification: '📜', Hackathon: '⚡', Coding: '💻', Sports: '🏆',
  Academic: '🎓', Workshop: '🛠️', Internship: '💼', Other: '🌟'
};

export default function Achievements() {
  const [achievements, setAchievements] = useState(initialAchievements);
  const [filter, setFilter] = useState('All');
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState({ title: '', category: 'Certification', organization: '', date: '', description: '', skills: '' });

  const filtered = filter === 'All' ? achievements : achievements.filter(a => a.category === filter);

  function addAchievement() {
    if (!form.title) return;
    const a: Achievement = {
      id: `ac${Date.now()}`,
      title: form.title,
      category: form.category,
      organization: form.organization,
      date: form.date || new Date().toISOString().slice(0, 10),
      description: form.description,
      skills: form.skills.split(',').map(s => s.trim()).filter(Boolean),
      verified: false,
    };
    setAchievements(prev => [a, ...prev]);
    setShowAdd(false);
    setForm({ title: '', category: 'Certification', organization: '', date: '', description: '', skills: '' });
    toast.success('Achievement added!');
  }

  return (
    <div className="fade-in-up" style={{ maxWidth: 1100 }}>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 style={{ fontSize: 20, fontWeight: 700, color: '#f1f5f9' }}>Achievement Portfolio</h2>
          <p style={{ fontSize: 13, color: '#64748b' }}>{achievements.length} achievements · {achievements.filter(a => a.verified).length} verified</p>
        </div>
        <button onClick={() => setShowAdd(!showAdd)} className="btn-primary flex items-center gap-2">
          <Plus size={14} /> Add Achievement
        </button>
      </div>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 12, marginBottom: 20 }}>
        {CATEGORIES.slice(0, 4).map(cat => {
          const count = achievements.filter(a => a.category === cat).length;
          return (
            <div key={cat} className="stat-card text-center" style={{ padding: 16 }}>
              <div style={{ fontSize: 24, marginBottom: 4 }}>{CATEGORY_ICONS[cat]}</div>
              <div style={{ fontSize: 20, fontWeight: 700, color: '#f1f5f9' }}>{count}</div>
              <div style={{ fontSize: 11, color: '#64748b' }}>{cat}</div>
            </div>
          );
        })}
      </div>

      {/* Add form */}
      {showAdd && (
        <div className="stat-card mb-5">
          <div style={{ fontSize: 13, fontWeight: 700, color: '#f1f5f9', marginBottom: 12 }}>New Achievement</div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 12 }}>
            <input className="input-dark" placeholder="Achievement title*" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} />
            <select className="input-dark" value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}>
              {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
            <input className="input-dark" placeholder="Issuing organization" value={form.organization} onChange={e => setForm({ ...form, organization: e.target.value })} />
            <input className="input-dark" type="date" value={form.date} onChange={e => setForm({ ...form, date: e.target.value })} />
            <input className="input-dark" placeholder="Description" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} style={{ gridColumn: 'span 2' }} />
            <input className="input-dark" placeholder="Skills (comma separated): React, AWS, Python" value={form.skills} onChange={e => setForm({ ...form, skills: e.target.value })} style={{ gridColumn: 'span 2' }} />
          </div>
          <div className="flex gap-3">
            <button onClick={addAchievement} className="btn-primary">Save Achievement</button>
            <button onClick={() => setShowAdd(false)} className="btn-secondary">Cancel</button>
            <div className="btn-secondary flex items-center gap-2 cursor-pointer ml-auto" style={{ fontSize: 12 }}>
              <Upload size={13} /> Upload Certificate (PDF/JPG)
            </div>
          </div>
        </div>
      )}

      {/* Filter */}
      <div className="flex gap-2 mb-5 flex-wrap">
        {['All', ...CATEGORIES].map(c => (
          <button key={c} onClick={() => setFilter(c)} className={filter === c ? 'btn-primary' : 'btn-secondary'} style={{ fontSize: 11, padding: '4px 12px' }}>
            {CATEGORY_ICONS[c] || '📋'} {c}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: 16 }}>
        {filtered.map(a => (
          <div key={a.id} className="stat-card glass-hover">
            <div className="flex items-start gap-3">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: 'rgba(124,58,237,0.15)', fontSize: 24 }}>
                {CATEGORY_ICONS[a.category] || '🌟'}
              </div>
              <div style={{ flex: 1 }}>
                <div className="flex items-center gap-2">
                  <div style={{ fontSize: 14, fontWeight: 700, color: '#f1f5f9' }}>{a.title}</div>
                  {a.verified && <CheckCircle size={13} style={{ color: '#10b981', flexShrink: 0 }} />}
                </div>
                <div style={{ fontSize: 12, color: '#64748b', marginTop: 2 }}>{a.organization} · {a.date}</div>
                <div style={{ fontSize: 11, color: '#94a3b8', marginTop: 6, lineHeight: 1.5 }}>{a.description}</div>
                <div className="flex flex-wrap gap-1 mt-3">
                  {a.skills.map(sk => (
                    <span key={sk} className="badge badge-violet" style={{ fontSize: 10 }}>{sk}</span>
                  ))}
                </div>
              </div>
              <div>
                <span className={`badge ${a.verified ? 'badge-green' : 'badge-amber'}`}>{a.verified ? 'Verified' : 'Self-reported'}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
