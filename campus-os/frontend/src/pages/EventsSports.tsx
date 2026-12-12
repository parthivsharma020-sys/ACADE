import { useState } from 'react';
import { Calendar, MapPin, CheckCircle, AlertTriangle, Plus } from 'lucide-react';
import { events as initialEvents } from '../store/demoData';
import type { Event } from '../types';
import toast from 'react-hot-toast';

const TYPE_COLORS: Record<string, string> = {
  Exam: '#ef4444', Sports: '#10b981', Workshop: '#7c3aed', Academic: '#06b6d4', Hackathon: '#f59e0b', Cultural: '#ec4899'
};

export default function EventsSports() {
  const [events, setEvents] = useState(initialEvents);

  function toggleRegister(id: string) {
    setEvents(prev => prev.map(e => {
      if (e.id !== id) return e;
      const updated = { ...e, registered: !e.registered };
      toast(updated.registered ? '✅ Registered!' : 'Removed from registrations');
      return updated;
    }));
  }

  const conflict = events.find(e => e.type === 'Sports' && e.date === '2026-12-13');
  const exam = events.find(e => e.type === 'Exam' && e.date === '2026-12-14');

  return (
    <div className="fade-in-up" style={{ maxWidth: 1100 }}>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 style={{ fontSize: 20, fontWeight: 700, color: '#f1f5f9' }}>Events & Sports</h2>
          <p style={{ fontSize: 13, color: '#64748b' }}>{events.filter(e => e.registered).length} registered · {events.length} total events</p>
        </div>
      </div>

      {/* Conflict Alert */}
      {conflict && exam && (
        <div className="p-4 rounded-xl mb-5 flex items-start gap-3" style={{ background: 'rgba(245,158,11,0.08)', border: '1px solid rgba(245,158,11,0.3)' }}>
          <AlertTriangle size={16} style={{ color: '#fcd34d', flexShrink: 0, marginTop: 1 }} />
          <div>
            <div style={{ fontSize: 13, fontWeight: 700, color: '#fcd34d' }}>⚡ AI Detected Schedule Conflict</div>
            <div style={{ fontSize: 12, color: '#94a3b8', marginTop: 2 }}>
              <strong>Badminton Tournament (Dec 13)</strong> falls the day before your <strong>DBMS Internal Exam (Dec 14)</strong>. 
              Recommendation: Limit tournament participation to 1 hour and prioritize DBMS revision tonight.
            </div>
          </div>
        </div>
      )}

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 12, marginBottom: 20 }}>
        {Object.entries(TYPE_COLORS).slice(0, 4).map(([type, color]) => (
          <div key={type} className="stat-card text-center">
            <div style={{ fontSize: 24, fontWeight: 700, color }}>{events.filter(e => e.type === type).length}</div>
            <div style={{ fontSize: 11, color: '#64748b' }}>{type} Events</div>
          </div>
        ))}
      </div>

      {/* Events List */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: 16 }}>
        {events.map(e => {
          const color = TYPE_COLORS[e.type] || '#7c3aed';
          return (
            <div key={e.id} className="stat-card glass-hover" style={{ borderLeft: `3px solid ${color}` }}>
              <div className="flex items-start justify-between">
                <div style={{ flex: 1 }}>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="badge" style={{ background: `${color}20`, color }}>{e.type}</span>
                    {e.registered && <CheckCircle size={12} style={{ color: '#10b981' }} />}
                  </div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: '#f1f5f9', marginBottom: 4 }}>{e.title}</div>
                  <div className="flex items-center gap-3" style={{ fontSize: 11, color: '#64748b' }}>
                    <span className="flex items-center gap-1"><Calendar size={11} />{e.date}</span>
                    <span className="flex items-center gap-1"><MapPin size={11} />{e.location}</span>
                  </div>
                  <div style={{ fontSize: 11, color: '#94a3b8', marginTop: 6 }}>{e.description}</div>
                </div>
              </div>
              <div className="flex gap-2 mt-4">
                <button
                  onClick={() => toggleRegister(e.id)}
                  className={e.registered ? 'btn-secondary' : 'btn-primary'}
                  style={{ fontSize: 11, padding: '5px 12px' }}
                >
                  {e.registered ? 'Unregister' : 'Register'}
                </button>
                <button className="btn-secondary" style={{ fontSize: 11, padding: '5px 12px' }}>+ Add to Calendar</button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
