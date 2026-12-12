import {
  LayoutDashboard, Bot, GraduationCap, CalendarDays,
  Users, Trophy, Zap, Wallet, Clock, Target,
  HardDrive, Settings, Sparkles, ChevronLeft, Swords
} from 'lucide-react';
import type { Page } from '../App';

const NAV_ITEMS: { id: Page; label: string; icon: React.ComponentType<any>; badge?: string }[] = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'ai-agent', label: 'AI Student Agent', icon: Bot, badge: 'AI' },
  { id: 'academics', label: 'Academics', icon: GraduationCap },
  { id: 'tasks', label: 'Tasks & Calendar', icon: CalendarDays },
  { id: 'collaboration', label: 'Collaboration', icon: Users },
  { id: 'achievements', label: 'Achievements', icon: Trophy },
  { id: 'events', label: 'Events & Sports', icon: Zap },
  { id: 'expenses', label: 'Expense Manager', icon: Wallet },
  { id: 'time', label: 'Time Intelligence', icon: Clock },
  { id: 'goals', label: 'Personal Goals', icon: Target },
  { id: 'recovery', label: 'Recovery Engine', icon: Swords, badge: '⚡' },
  { id: 'vault', label: 'Cloud Media Vault', icon: HardDrive },
  { id: 'settings', label: 'Settings', icon: Settings },
];

interface Props {
  currentPage: Page;
  onNavigate: (p: Page) => void;
  isOpen: boolean;
}

export default function Sidebar({ currentPage, onNavigate, isOpen }: Props) {
  if (!isOpen) return null;

  return (
    <aside className="flex flex-col h-full" style={{ width: 220, background: '#080b17', borderRight: '1px solid rgba(255,255,255,0.05)', flexShrink: 0 }}>
      {/* Logo */}
      <div className="p-4 flex items-center gap-3" style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
        <div className="w-8 h-8 rounded-lg flex items-center justify-center pulse-glow" style={{ background: 'linear-gradient(135deg,#7c3aed,#06b6d4)' }}>
          <Sparkles size={16} color="white" />
        </div>
        <div>
          <div className="font-bold text-sm gradient-text">CampusOS AI</div>
          <div style={{ fontSize: 10, color: '#475569', letterSpacing: '0.05em' }}>HACKATHON DEMO</div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 p-3 overflow-y-auto" style={{ gap: 2, display: 'flex', flexDirection: 'column' }}>
        {NAV_ITEMS.map(({ id, label, icon: Icon, badge }) => (
          <button
            key={id}
            onClick={() => onNavigate(id)}
            className={`sidebar-link ${currentPage === id ? 'active' : ''}`}
            style={{ width: '100%', textAlign: 'left' }}
          >
            <Icon size={15} style={{ flexShrink: 0 }} />
            <span style={{ flex: 1 }}>{label}</span>
            {badge && (
              <span className="badge badge-violet" style={{ fontSize: 9 }}>{badge}</span>
            )}
          </button>
        ))}
      </nav>

      {/* Profile */}
      <div className="p-3" style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}>
        <div className="flex items-center gap-2 p-2 rounded-lg" style={{ background: 'rgba(255,255,255,0.03)' }}>
          <div className="w-7 h-7 rounded-full flex items-center justify-center text-white font-bold" style={{ background: 'linear-gradient(135deg,#7c3aed,#06b6d4)', fontSize: 11 }}>AM</div>
          <div>
            <div style={{ fontSize: 12, fontWeight: 600, color: '#f1f5f9' }}>Aryan Mehta</div>
            <div style={{ fontSize: 10, color: '#475569' }}>Sem 5 · CE · CGPA 8.4</div>
          </div>
        </div>
      </div>
    </aside>
  );
}
