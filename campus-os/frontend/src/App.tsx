import { useState, useCallback } from 'react';
import { Toaster } from 'react-hot-toast';
import Sidebar from './components/Sidebar';
import TopNav from './components/TopNav';
import Overview from './pages/Overview';
import AIAgent from './pages/AIAgent';
import Academics from './pages/Academics';
import TasksCalendar from './pages/TasksCalendar';
import Collaboration from './pages/Collaboration';
import Achievements from './pages/Achievements';
import EventsSports from './pages/EventsSports';
import ExpenseManager from './pages/ExpenseManager';
import TimeIntelligence from './pages/TimeIntelligence';
import PersonalGoals from './pages/PersonalGoals';
import CloudVault from './pages/CloudVault';
import Settings from './pages/Settings';
import RecoveryEngine from './pages/RecoveryEngine';
import AWSStatus from './components/AWSStatus';

export type Page =
  | 'overview' | 'ai-agent' | 'academics' | 'tasks'
  | 'collaboration' | 'achievements' | 'events' | 'expenses'
  | 'time' | 'goals' | 'recovery' | 'vault' | 'settings';

const PAGE_MAP: Record<Page, React.ComponentType<any>> = {
  overview: Overview,
  'ai-agent': AIAgent,
  academics: Academics,
  tasks: TasksCalendar,
  collaboration: Collaboration,
  achievements: Achievements,
  events: EventsSports,
  expenses: ExpenseManager,
  time: TimeIntelligence,
  goals: PersonalGoals,
  recovery: RecoveryEngine,
  vault: CloudVault,
  settings: Settings,
};

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('overview');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [awsStatusOpen, setAwsStatusOpen] = useState(false);

  const navigate = useCallback((page: Page) => setCurrentPage(page), []);
  const PageComponent = PAGE_MAP[currentPage];

  return (
    <div className="flex h-screen overflow-hidden" style={{ background: '#0a0d1a' }}>
      <Toaster
        position="top-right"
        toastOptions={{
          style: { background: '#111827', color: '#f1f5f9', border: '1px solid rgba(255,255,255,0.08)', fontSize: '13px' },
          success: { iconTheme: { primary: '#10b981', secondary: '#111827' } },
          error: { iconTheme: { primary: '#ef4444', secondary: '#111827' } },
        }}
      />

      <Sidebar
        currentPage={currentPage}
        onNavigate={navigate}
        isOpen={sidebarOpen}
      />

      <div className="flex-1 flex flex-col overflow-hidden">
        <TopNav
          onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
          onNavigate={navigate}
          onAWSStatus={() => setAwsStatusOpen(!awsStatusOpen)}
          currentPage={currentPage}
        />
        <main className="flex-1 overflow-y-auto p-6">
          <PageComponent onNavigate={navigate} />
        </main>
      </div>

      {awsStatusOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center" style={{ background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)' }}>
          <AWSStatus onClose={() => setAwsStatusOpen(false)} />
        </div>
      )}
    </div>
  );
}
