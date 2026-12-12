import { useState } from 'react';
import { Plus, CheckCircle, Circle, Clock, AlertCircle, Trash2 } from 'lucide-react';
import { tasks as initialTasks } from '../store/demoData';
import type { Task } from '../types';
import toast from 'react-hot-toast';

export default function TasksCalendar() {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [view, setView] = useState<'kanban' | 'list'>('kanban');
  const [newTitle, setNewTitle] = useState('');
  const [newDue, setNewDue] = useState('');
  const [newPriority, setNewPriority] = useState<'high' | 'medium' | 'low'>('medium');

  function addTask() {
    if (!newTitle.trim()) return;
    const t: Task = { id: `t${Date.now()}`, title: newTitle, description: '', dueDate: newDue || '2026-12-20', priority: newPriority, status: 'todo', category: 'Personal' };
    setTasks(prev => [t, ...prev]);
    setNewTitle(''); setNewDue('');
    toast.success('Task created!');
  }

  function toggleStatus(id: string) {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, status: t.status === 'done' ? 'todo' : 'done' } : t));
  }

  function deleteTask(id: string) {
    setTasks(prev => prev.filter(t => t.id !== id));
    toast('Task deleted', { icon: '🗑️' });
  }

  const columns = [
    { id: 'todo', label: 'To Do', color: '#64748b' },
    { id: 'in_progress', label: 'In Progress', color: '#7c3aed' },
    { id: 'done', label: 'Done', color: '#10b981' },
  ] as const;

  const priorityColor: Record<string, string> = { high: '#ef4444', medium: '#f59e0b', low: '#10b981' };

  return (
    <div className="fade-in-up" style={{ maxWidth: 1200 }}>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 style={{ fontSize: 20, fontWeight: 700, color: '#f1f5f9' }}>Tasks & Calendar</h2>
          <p style={{ fontSize: 13, color: '#64748b' }}>{tasks.filter(t => t.status !== 'done').length} pending · {tasks.filter(t => t.status === 'done').length} completed</p>
        </div>
        <div className="flex gap-2">
          <button onClick={() => setView('kanban')} className={view === 'kanban' ? 'btn-primary' : 'btn-secondary'} style={{ padding: '6px 14px', fontSize: 12 }}>Kanban</button>
          <button onClick={() => setView('list')} className={view === 'list' ? 'btn-primary' : 'btn-secondary'} style={{ padding: '6px 14px', fontSize: 12 }}>List</button>
        </div>
      </div>

      {/* Add Task */}
      <div className="stat-card mb-5 flex items-center gap-3 flex-wrap">
        <input className="input-dark" style={{ flex: 2, minWidth: 200 }} placeholder="New task title..." value={newTitle} onChange={e => setNewTitle(e.target.value)} onKeyDown={e => e.key === 'Enter' && addTask()} />
        <input className="input-dark" type="date" style={{ flex: 1, minWidth: 140 }} value={newDue} onChange={e => setNewDue(e.target.value)} />
        <select className="input-dark" style={{ flex: 1, minWidth: 110 }} value={newPriority} onChange={e => setNewPriority(e.target.value as any)}>
          <option value="high">🔴 High</option>
          <option value="medium">🟡 Medium</option>
          <option value="low">🟢 Low</option>
        </select>
        <button onClick={addTask} className="btn-primary flex items-center gap-1" style={{ padding: '8px 14px', flexShrink: 0 }}>
          <Plus size={14} /> Add
        </button>
      </div>

      {view === 'kanban' ? (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 16 }}>
          {columns.map(col => (
            <div key={col.id}>
              <div className="flex items-center gap-2 mb-3">
                <div className="w-2 h-2 rounded-full" style={{ background: col.color }} />
                <span style={{ fontSize: 12, fontWeight: 700, color: '#94a3b8' }}>{col.label.toUpperCase()}</span>
                <span className="badge badge-violet ml-auto">{tasks.filter(t => t.status === col.id).length}</span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8, minHeight: 100 }}>
                {tasks.filter(t => t.status === col.id).map(t => {
                  const overdue = t.status !== 'done' && new Date(t.dueDate) < new Date();
                  return (
                    <div key={t.id} className="stat-card glass-hover" style={{ padding: 12, cursor: 'pointer' }}>
                      <div className="flex items-start gap-2">
                        <button onClick={() => toggleStatus(t.id)} style={{ marginTop: 1, flexShrink: 0 }}>
                          {t.status === 'done' ? <CheckCircle size={14} style={{ color: '#10b981' }} /> : <Circle size={14} style={{ color: '#475569' }} />}
                        </button>
                        <div style={{ flex: 1 }}>
                          <div style={{ fontSize: 12, fontWeight: 600, color: t.status === 'done' ? '#475569' : '#f1f5f9', textDecoration: t.status === 'done' ? 'line-through' : 'none' }}>{t.title}</div>
                          <div className="flex items-center gap-2 mt-1.5">
                            <span className={`badge ${t.priority === 'high' ? 'badge-red' : t.priority === 'medium' ? 'badge-amber' : 'badge-green'}`} style={{ fontSize: 9 }}>{t.priority}</span>
                            <span style={{ fontSize: 10, color: overdue ? '#fca5a5' : '#64748b', display: 'flex', alignItems: 'center', gap: 2 }}>
                              {overdue && <AlertCircle size={9} />}{t.dueDate.slice(5)}
                            </span>
                            {t.aiGenerated && <span className="badge badge-violet" style={{ fontSize: 9 }}>AI</span>}
                          </div>
                          {t.category && <span style={{ fontSize: 10, color: '#475569' }}>{t.category}</span>}
                        </div>
                        <button onClick={() => deleteTask(t.id)} style={{ color: '#475569', flexShrink: 0 }}>
                          <Trash2 size={11} />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="stat-card">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            {tasks.sort((a, b) => a.priority === 'high' ? -1 : 1).map(t => {
              const overdue = t.status !== 'done' && new Date(t.dueDate) < new Date();
              return (
                <div key={t.id} className="flex items-center gap-3 p-3 rounded-xl" style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.04)' }}>
                  <button onClick={() => toggleStatus(t.id)}>
                    {t.status === 'done' ? <CheckCircle size={15} style={{ color: '#10b981' }} /> : <Circle size={15} style={{ color: '#475569' }} />}
                  </button>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 12, fontWeight: 600, color: t.status === 'done' ? '#475569' : '#f1f5f9', textDecoration: t.status === 'done' ? 'line-through' : 'none' }}>{t.title}</div>
                    <div style={{ fontSize: 11, color: '#64748b' }}>{t.category}</div>
                  </div>
                  <span style={{ fontSize: 11, color: overdue ? '#fca5a5' : '#64748b' }}>{t.dueDate}</span>
                  <span className={`badge ${t.priority === 'high' ? 'badge-red' : t.priority === 'medium' ? 'badge-amber' : 'badge-green'}`}>{t.priority}</span>
                  <span className={`badge ${t.status === 'done' ? 'badge-green' : t.status === 'in_progress' ? 'badge-violet' : 'badge-cyan'}`}>{t.status}</span>
                  <button onClick={() => deleteTask(t.id)} style={{ color: '#475569' }}><Trash2 size={12} /></button>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
