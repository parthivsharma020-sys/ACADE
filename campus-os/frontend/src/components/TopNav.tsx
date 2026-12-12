import { useState } from 'react';
import { Menu, Search, Bell, Sun, Moon, Server, Sparkles, ChevronRight } from 'lucide-react';
import type { Page } from '../App';

const PAGE_TITLES: Record<Page, string> = {
  overview: 'Overview',
  'ai-agent': 'AI Student Agent',
  academics: 'Academics',
  tasks: 'Tasks & Calendar',
  collaboration: 'Student Collaboration',
  achievements: 'Achievements',
  events: 'Events & Sports',
  expenses: 'Expense Manager',
  time: 'Time Intelligence',
  goals: 'Personal Goals',
  recovery: 'Recovery Engine',
  vault: 'Cloud Media Vault',
  settings: 'Settings',
};

interface Props {
  onToggleSidebar: () => void;
  onNavigate: (p: Page) => void;
  onAWSStatus: () => void;
  currentPage: Page;
}

export default function TopNav({ onToggleSidebar, onNavigate, onAWSStatus, currentPage }: Props) {
  const [dark, setDark] = useState(true);
  const [search, setSearch] = useState('');
  const [notifOpen, setNotifOpen] = useState(false);

  const notifications = [
    { id: 1, text: 'DBMS Exam in 2 days!', type: 'warning', time: '10m ago' },
    { id: 2, text: 'SRS Assignment is overdue', type: 'error', time: '1h ago' },
    { id: 3, text: 'Budget 86% utilized this month', type: 'warning', time: '2h ago' },
    { id: 4, text: 'AWS CCP Certificate uploaded', type: 'success', time: '1d ago' },
  ];

  return (
    <header className="flex items-center gap-3 px-6" style={{ height: 56, borderBottom: '1px solid rgba(255,255,255,0.05)', background: 'rgba(8,11,23,0.95)', backdropFilter: 'blur(12px)', flexShrink: 0 }}>
      <button onClick={onToggleSidebar} className="btn-secondary" style={{ padding: '6px 8px' }}>
        <Menu size={16} />
      </button>

      <div style={{ color: '#475569', fontSize: 13 }}>
        CampusOS AI <ChevronRight size={12} style={{ display: 'inline', margin: '0 2px' }} />
        <span style={{ color: '#f1f5f9' }}>{PAGE_TITLES[currentPage]}</span>
      </div>

      <div className="flex-1" />

      {/* Search */}
      <div style={{ position: 'relative' }}>
        <Search size={14} style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', color: '#475569' }} />
        <input
          className="input-dark"
          style={{ paddingLeft: 32, width: 220, height: 34 }}
          placeholder="Search anything..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>

      {/* AWS Status */}
      <button onClick={onAWSStatus} className="btn-secondary flex items-center gap-1" style={{ padding: '5px 10px', fontSize: 12 }}>
        <div className="w-2 h-2 rounded-full" style={{ background: '#10b981' }} />
        <Server size={13} />
        AWS
      </button>

      {/* Notifications */}
      <div style={{ position: 'relative' }}>
        <button className="btn-secondary" style={{ padding: '6px 8px', position: 'relative' }} onClick={() => setNotifOpen(!notifOpen)}>
          <Bell size={16} />
          <span style={{ position: 'absolute', top: 4, right: 4, width: 7, height: 7, borderRadius: '50%', background: '#ef4444', border: '1.5px solid #080b17' }} />
        </button>
        {notifOpen && (
          <div className="glass" style={{ position: 'absolute', right: 0, top: 42, width: 300, borderRadius: 12, zIndex: 100, padding: 12 }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: '#94a3b8', marginBottom: 8 }}>NOTIFICATIONS</div>
            {notifications.map(n => (
              <div key={n.id} className="flex items-start gap-2 p-2 rounded-lg" style={{ marginBottom: 4, background: 'rgba(255,255,255,0.03)' }}>
                <div className="w-2 h-2 rounded-full mt-1.5 flex-shrink-0" style={{ background: n.type === 'error' ? '#ef4444' : n.type === 'warning' ? '#f59e0b' : '#10b981' }} />
                <div>
                  <div style={{ fontSize: 12, color: '#f1f5f9' }}>{n.text}</div>
                  <div style={{ fontSize: 11, color: '#475569' }}>{n.time}</div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* AI Agent shortcut */}
      <button onClick={() => onNavigate('ai-agent')} className="btn-primary flex items-center gap-2" style={{ padding: '5px 12px', fontSize: 12 }}>
        <Sparkles size={13} />
        Campus Copilot
      </button>

      {/* Theme toggle */}
      <button onClick={() => setDark(!dark)} className="btn-secondary" style={{ padding: '6px 8px' }}>
        {dark ? <Sun size={15} /> : <Moon size={15} />}
      </button>
    </header>
  );
}
