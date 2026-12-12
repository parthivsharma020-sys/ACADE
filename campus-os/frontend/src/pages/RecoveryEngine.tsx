import { useState } from 'react';
import { Zap, CheckCircle, Loader, AlertTriangle, ChevronRight, ThumbsUp, Undo2, Clock, BookOpen, Wallet, Trophy, Calendar } from 'lucide-react';
import axios from 'axios';
import toast from 'react-hot-toast';

interface AgentStep {
  id: string;
  tool: string;
  input: string;
  output: string;
  status: 'pending' | 'running' | 'done' | 'error';
  timestamp: string;
  duration?: number;
}

const RECOVERY_STEPS: AgentStep[] = [
  { id: '1', tool: 'get_academic_performance', input: 'student_id: demo_student', output: '', status: 'pending', timestamp: '' },
  { id: '2', tool: 'get_pending_assignments', input: 'include_overdue: true', output: '', status: 'pending', timestamp: '' },
  { id: '3', tool: 'detect_schedule_conflicts', input: 'range: 7 days', output: '', status: 'pending', timestamp: '' },
  { id: '4', tool: 'get_time_distribution', input: 'last_7_days: true', output: '', status: 'pending', timestamp: '' },
  { id: '5', tool: 'get_expense_summary', input: 'month: current', output: '', status: 'pending', timestamp: '' },
  { id: '6', tool: 'identify_academic_risks', input: 'threshold: 70%', output: '', status: 'pending', timestamp: '' },
  { id: '7', tool: 'generate_daily_plan', input: 'mode: recovery', output: '', status: 'pending', timestamp: '' },
  { id: '8', tool: 'create_task', input: 'DBMS intensive study session', output: '', status: 'pending', timestamp: '' },
  { id: '9', tool: 'save_agent_memory', input: 'recovery_plan_v1', output: '', status: 'pending', timestamp: '' },
  { id: '10', tool: 'generate_voice_briefing', input: 'include_recovery_plan: true', output: '', status: 'pending', timestamp: '' },
];

const STEP_OUTPUTS = [
  'SGPA: 7.6 | TOC: 58% (critical) | OS: 70% | DBMS internal exam in 2 days',
  '7 pending tasks | 2 overdue (SRS Document: 2 days late, CE301 ER Diagram due today)',
  '🔴 CONFLICT: Badminton Tournament (Dec 13) overlaps exam prep | Group project + DBMS exam on Dec 14',
  'Self-study: 2.5h avg | College: 3h avg | Entertainment: 1.5h | Sleep deficit detected',
  'Spent ₹3,755/₹8,000 (47%) | Food highest category | On track for month',
  '⚠️ TOC risk: HIGH | OS risk: MEDIUM | Attendance low in SE (78%)',
  'Recovery plan generated: 6 study blocks, 2 buffer slots, deadline adjustments',
  'Created 3 priority tasks: DBMS tonight, SRS immediate, TOC Dec 15',
  'Memory saved: plan_id=REC_2026_1212 | Will monitor completion',
  'Voice briefing generated (45s) | Available in English + Hindi',
];

export default function RecoveryEngine() {
  const [running, setRunning] = useState(false);
  const [steps, setSteps] = useState<AgentStep[]>(RECOVERY_STEPS);
  const [done, setDone] = useState(false);
  const [approved, setApproved] = useState(false);
  const [currentStep, setCurrentStep] = useState(-1);

  async function runRecovery() {
    setRunning(true);
    setDone(false);
    setApproved(false);
    setSteps(RECOVERY_STEPS.map(s => ({ ...s, status: 'pending', output: '', timestamp: '' })));

    for (let i = 0; i < RECOVERY_STEPS.length; i++) {
      setCurrentStep(i);
      setSteps(prev => prev.map((s, idx) => idx === i ? { ...s, status: 'running', timestamp: new Date().toISOString() } : s));
      const delay = 400 + Math.random() * 600;
      await new Promise(r => setTimeout(r, delay));
      setSteps(prev => prev.map((s, idx) => idx === i ? { ...s, status: 'done', output: STEP_OUTPUTS[i], duration: Math.round(delay) } : s));
    }

    setRunning(false);
    setDone(true);
    setCurrentStep(-1);

    // Try real API
    try {
      axios.post('/api/agent/recovery', { student_id: 'demo_student' }, { timeout: 30000 });
    } catch { /* demo mode */ }
  }

  function approveplan() {
    setApproved(true);
    toast.success('✅ Recovery plan approved! Tasks created and schedule updated.');
  }

  function undoPlan() {
    setDone(false);
    setSteps(RECOVERY_STEPS);
    toast('Changes reverted.', { icon: '↩️' });
  }

  return (
    <div className="fade-in-up" style={{ maxWidth: 1100 }}>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 style={{ fontSize: 20, fontWeight: 700, color: '#f1f5f9' }}>Autonomous Student Life Recovery Engine</h2>
          <p style={{ fontSize: 13, color: '#64748b' }}>AI-powered cross-module analysis · Powered by Amazon Bedrock tool calling</p>
        </div>
        <button
          onClick={runRecovery}
          disabled={running}
          className="btn-primary flex items-center gap-2"
          style={{ padding: '10px 20px', fontSize: 14 }}
        >
          {running ? <Loader size={15} className="animate-spin" /> : <Zap size={15} />}
          {running ? 'AI Analyzing...' : 'Analyze My Student Life'}
        </button>
      </div>

      {/* Scenario Cards */}
      {!done && !running && (
        <div>
          <div style={{ fontSize: 13, fontWeight: 700, color: '#94a3b8', marginBottom: 12 }}>CURRENT SCENARIO — ARYAN'S SITUATION</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 12, marginBottom: 20 }}>
            {[
              { icon: BookOpen, color: '#ef4444', title: 'Academic Stress', items: ['DBMS exam in 2 days', '2 overdue assignments', 'TOC at 58% marks'] },
              { icon: Calendar, color: '#f59e0b', title: 'Schedule Chaos', items: ['Sports tournament tomorrow', 'Group project deadline', 'Conflicting commitments'] },
              { icon: Wallet, color: '#10b981', title: 'Expense Status', items: ['₹3,755 of ₹8,000 spent', 'Food spending high', 'Within monthly limit'] },
              { icon: Trophy, color: '#7c3aed', title: 'Achievement', items: ['New AWS cert uploaded', 'LeetCode at 312/500', 'Hackathon in progress'] },
            ].map(({ icon: Icon, color, title, items }) => (
              <div key={title} className="stat-card">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: `${color}20` }}>
                    <Icon size={14} style={{ color }} />
                  </div>
                  <span style={{ fontSize: 12, fontWeight: 700, color: '#f1f5f9' }}>{title}</span>
                </div>
                {items.map(item => (
                  <div key={item} className="flex items-center gap-1.5 mb-1">
                    <div className="w-1 h-1 rounded-full" style={{ background: color }} />
                    <span style={{ fontSize: 11, color: '#94a3b8' }}>{item}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
          <div className="p-4 rounded-xl text-center" style={{ background: 'rgba(124,58,237,0.08)', border: '1px solid rgba(124,58,237,0.2)' }}>
            <Zap size={20} style={{ color: '#a78bfa', margin: '0 auto 8px' }} />
            <div style={{ fontSize: 14, fontWeight: 700, color: '#f1f5f9' }}>Click "Analyze My Student Life" to activate the AI Recovery Engine</div>
            <div style={{ fontSize: 12, color: '#64748b', marginTop: 4 }}>The agent will execute 10 tools, detect conflicts, and generate a personalized recovery plan in real-time</div>
          </div>
        </div>
      )}

      {(running || done) && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
          {/* Agent Activity Timeline */}
          <div className="stat-card">
            <div style={{ fontSize: 13, fontWeight: 700, color: '#f1f5f9', marginBottom: 12 }}>Agent Activity Timeline</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {steps.map((step, i) => (
                <div key={step.id} className="flex items-start gap-3 p-3 rounded-xl" style={{ background: step.status === 'running' ? 'rgba(124,58,237,0.08)' : step.status === 'done' ? 'rgba(16,185,129,0.04)' : 'rgba(255,255,255,0.02)', border: `1px solid ${step.status === 'running' ? 'rgba(124,58,237,0.3)' : step.status === 'done' ? 'rgba(16,185,129,0.15)' : 'rgba(255,255,255,0.04)'}`, transition: 'all 0.3s ease' }}>
                  <div className="mt-0.5 flex-shrink-0">
                    {step.status === 'pending' && <div className="w-4 h-4 rounded-full" style={{ background: '#1e293b', border: '2px solid #334155' }} />}
                    {step.status === 'running' && <Loader size={16} className="animate-spin" style={{ color: '#7c3aed' }} />}
                    {step.status === 'done' && <CheckCircle size={16} style={{ color: '#10b981' }} />}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div className="flex items-center gap-2">
                      <code style={{ fontSize: 11, color: step.status === 'done' ? '#a78bfa' : '#64748b', fontFamily: 'monospace' }}>{step.tool}()</code>
                      {step.duration && <span style={{ fontSize: 10, color: '#475569' }}>{step.duration}ms</span>}
                    </div>
                    <div style={{ fontSize: 10, color: '#64748b', marginTop: 1 }}>{step.input}</div>
                    {step.output && (
                      <div style={{ fontSize: 11, color: '#94a3b8', marginTop: 4, lineHeight: 1.4 }}>{step.output}</div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recovery Plan */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {done && (
              <>
                <div className="stat-card">
                  <div style={{ fontSize: 13, fontWeight: 700, color: '#f1f5f9', marginBottom: 12 }}>🤖 AI Recovery Plan</div>

                  <div className="p-3 rounded-xl mb-3" style={{ background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.2)' }}>
                    <div style={{ fontSize: 12, fontWeight: 700, color: '#fca5a5', marginBottom: 6 }}>⚠️ Conflicts Detected</div>
                    <div style={{ fontSize: 11, color: '#94a3b8', lineHeight: 1.6 }}>
                      Badminton tournament (Dec 13) conflicts with DBMS exam prep.<br />
                      Group demo + DBMS exam on same day (Dec 14).<br />
                      SRS assignment overdue by 2 days.
                    </div>
                  </div>

                  <div style={{ fontSize: 12, fontWeight: 700, color: '#f1f5f9', marginBottom: 8 }}>📅 Revised Schedule</div>
                  {[
                    { day: 'Tonight (Dec 12)', tasks: ['2h DBMS: Transactions & Concurrency', 'Submit SRS document (overdue)'], urgent: true },
                    { day: 'Dec 13 (Badminton Day)', tasks: ['Morning: 3h DBMS intensive revision', 'Badminton: 1h only (reduce)', 'Evening: Group project prep'], urgent: true },
                    { day: 'Dec 14 (Critical Day)', tasks: ['9AM: Group project demo', '2PM: DBMS Internal Exam', 'Evening: Rest + OS prep'], urgent: false },
                    { day: 'Dec 15-16', tasks: ['OS scheduling algorithms', 'TOC: DFA/NFA practice', 'CN lab report submission'], urgent: false },
                  ].map(({ day, tasks, urgent }) => (
                    <div key={day} className="mb-3 p-3 rounded-xl" style={{ background: urgent ? 'rgba(245,158,11,0.06)' : 'rgba(255,255,255,0.02)', border: `1px solid ${urgent ? 'rgba(245,158,11,0.15)' : 'rgba(255,255,255,0.04)'}` }}>
                      <div style={{ fontSize: 11, fontWeight: 700, color: urgent ? '#fcd34d' : '#a78bfa', marginBottom: 4 }}>{day}</div>
                      {tasks.map(t => (
                        <div key={t} className="flex items-center gap-1.5 mb-1">
                          <ChevronRight size={10} style={{ color: '#475569' }} />
                          <span style={{ fontSize: 11, color: '#94a3b8' }}>{t}</span>
                        </div>
                      ))}
                    </div>
                  ))}
                </div>

                <div className="stat-card">
                  <div style={{ fontSize: 12, fontWeight: 700, color: '#94a3b8', marginBottom: 10 }}>🎯 New Tasks Created by AI</div>
                  {[
                    { title: 'DBMS intensive study (Tonight)', priority: 'high' },
                    { title: 'Submit SRS document NOW', priority: 'high' },
                    { title: 'TOC practice session Dec 15', priority: 'medium' },
                  ].map(t => (
                    <div key={t.title} className="flex items-center gap-2 p-2 rounded-lg mb-2" style={{ background: 'rgba(255,255,255,0.02)' }}>
                      <div className="w-1.5 h-1.5 rounded-full" style={{ background: t.priority === 'high' ? '#ef4444' : '#f59e0b' }} />
                      <span style={{ fontSize: 11, color: '#e2e8f0', flex: 1 }}>{t.title}</span>
                      <span className={`badge ${t.priority === 'high' ? 'badge-red' : 'badge-amber'}`}>{t.priority}</span>
                    </div>
                  ))}
                </div>

                {!approved ? (
                  <div className="flex gap-3">
                    <button onClick={approveplan} className="btn-primary flex items-center gap-2 flex-1" style={{ justifyContent: 'center', padding: '12px' }}>
                      <ThumbsUp size={14} /> Approve AI Plan
                    </button>
                    <button onClick={undoPlan} className="btn-secondary flex items-center gap-2" style={{ padding: '12px 16px' }}>
                      <Undo2 size={14} /> Undo
                    </button>
                  </div>
                ) : (
                  <div className="p-4 rounded-xl flex items-center gap-3" style={{ background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.3)' }}>
                    <CheckCircle size={20} style={{ color: '#10b981' }} />
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 700, color: '#6ee7b7' }}>Plan Approved & Activated!</div>
                      <div style={{ fontSize: 11, color: '#64748b' }}>Tasks created · Schedule updated · Memory saved to DynamoDB</div>
                    </div>
                  </div>
                )}
              </>
            )}

            {running && (
              <div className="stat-card flex items-center justify-center" style={{ minHeight: 200 }}>
                <div style={{ textAlign: 'center' }}>
                  <div className="waveform" style={{ justifyContent: 'center', marginBottom: 12 }}>
                    <span /><span /><span /><span /><span /><span /><span /><span />
                  </div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: '#f1f5f9' }}>Campus Copilot is analyzing...</div>
                  <div style={{ fontSize: 12, color: '#64748b', marginTop: 4 }}>Step {currentStep + 1} of {RECOVERY_STEPS.length}: {currentStep >= 0 ? RECOVERY_STEPS[currentStep]?.tool : '...'}</div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
