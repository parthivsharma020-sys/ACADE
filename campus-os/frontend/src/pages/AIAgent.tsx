import { useState, useRef, useEffect } from 'react';
import { Bot, Send, Sparkles, Mic, Volume2, Loader, CheckCircle, AlertCircle, Zap } from 'lucide-react';
import axios from 'axios';

interface Message {
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  thinking?: boolean;
}

interface AgentTool {
  name: string;
  status: 'pending' | 'running' | 'done';
  result?: string;
}

export default function AIAgent() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: "👋 Hi Aryan! I'm **Campus Copilot**, your autonomous AI student agent powered by Amazon Bedrock.\n\nI can analyze your academics, tasks, expenses, and schedule simultaneously to give you personalized insights. I remember your progress and can take actions on your behalf.\n\nTry asking me:\n- *\"Analyze my student life and create a recovery plan\"*\n- *\"What should I focus on today?\"*\n- *\"Summarize my academic performance\"*\n- *\"Am I on track with my goals?\"*",
      timestamp: new Date().toISOString(),
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [tools, setTools] = useState<AgentTool[]>([]);
  const [audioPlaying, setAudioPlaying] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => { messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages]);

  const QUICK_PROMPTS = [
    "Analyze my student life",
    "What are my weak subjects?",
    "Create today's study plan",
    "Summarize my expenses this month",
    "Am I on track with my goals?",
    "What events conflict this week?",
  ];

  async function sendMessage(text?: string) {
    const userText = text || input.trim();
    if (!userText || loading) return;
    setInput('');

    const userMsg: Message = { role: 'user', content: userText, timestamp: new Date().toISOString() };
    setMessages(prev => [...prev, userMsg]);
    setLoading(true);
    setTools([]);

    // Show thinking
    setMessages(prev => [...prev, { role: 'assistant', content: '', timestamp: new Date().toISOString(), thinking: true }]);

    // Simulate agent tool calls for demo
    const demoTools: AgentTool[] = [
      { name: 'get_student_profile', status: 'running' },
      { name: 'get_academic_performance', status: 'pending' },
      { name: 'get_pending_assignments', status: 'pending' },
      { name: 'identify_academic_risks', status: 'pending' },
    ];
    setTools([...demoTools]);

    for (let i = 0; i < demoTools.length; i++) {
      await new Promise(r => setTimeout(r, 600));
      setTools(prev => prev.map((t, idx) => idx === i ? { ...t, status: 'done', result: `Retrieved ${t.name.replace('get_', '').replace(/_/g, ' ')}` } : idx === i + 1 ? { ...t, status: 'running' } : t));
    }

    try {
      const res = await axios.post('/api/agent/chat', { message: userText, student_id: 'demo_student' }, { timeout: 30000 });
      setMessages(prev => prev.filter(m => !m.thinking).concat({ role: 'assistant', content: res.data.response, timestamp: new Date().toISOString() }));
    } catch {
      // Fallback demo responses
      const demoResponse = getDemoResponse(userText);
      setMessages(prev => prev.filter(m => !m.thinking).concat({ role: 'assistant', content: demoResponse, timestamp: new Date().toISOString() }));
    } finally {
      setLoading(false);
    }
  }

  function getDemoResponse(query: string): string {
    const q = query.toLowerCase();
    if (q.includes('analyze') || q.includes('student life') || q.includes('recovery')) {
      return `## 🔍 Student Life Analysis — Aryan Mehta

**Academic Health: ⚠️ Needs Attention**
- SGPA: 7.6 (Target: 9.0) — gap of 1.4 points
- Theory of Computation is at 58% — highest risk subject
- 2 overdue assignments detected (SRS Document is 2 days late)
- OS attendance at 80% — monitor closely

**Schedule Conflicts Detected:**
1. 🔴 Badminton Tournament (Dec 13) overlaps with DBMS exam prep
2. 🔴 Group project demo (Dec 14) + DBMS Internal on same day
3. 🟡 TOC study session needed but no time blocked

**Expense Status:**
- Monthly spend: ₹3,755 of ₹8,000 budget (47%)
- Food spending is highest category (₹1,670)
- Budget looking healthy for the month ✅

**🤖 AI Recovery Plan:**
1. **Tonight (Dec 12):** 2h DBMS revision + Submit SRS document immediately
2. **Tomorrow (Dec 13):** 3h DBMS intensive study, reduce Badminton to 1h
3. **Dec 14:** Group project demo morning + DBMS exam afternoon
4. **Dec 15-16:** OS + TOC study sessions

**Suggested Tasks Created:**
- ✅ DBMS intensive revision session (Tonight, High priority)
- ✅ Submit SRS assignment immediately (Overdue)
- ✅ TOC automata practice (Dec 15, Medium priority)

Shall I approve these changes to your schedule?`;
    }
    if (q.includes('weak') || q.includes('subject')) {
      return `## 📚 Subject Analysis

**Needs Immediate Attention:**
- **Theory of Computation (CE305):** 58% — Risk of grade drop. Focus on DFA/NFA before semester exams.
- **Operating Systems (CE302):** 70% — Below target. Scheduling algorithms need revision.

**Performing Well:**
- **Cloud Computing (CE306):** 95% — Excellent! 🌟
- **Computer Networks (CE303):** 94% — Great work!

**AI Recommendation:** Allocate 60% of study time to TOC and OS this week. Use the remaining 40% for DBMS exam preparation.`;
    }
    if (q.includes('today') || q.includes('plan')) {
      return `## 📅 Today's Personalized Study Plan

**Morning (9 AM - 12 PM)**
- 9:00-10:30: DBMS revision — Transactions & Concurrency
- 10:30-11:00: Break + stretching
- 11:00-12:00: OS — Process Scheduling algorithms

**Afternoon (2 PM - 5 PM)**
- 2:00-3:30: CampusOS Group Project work
- 3:30-5:00: Submit SRS assignment (OVERDUE — Priority!)

**Evening (7 PM - 9 PM)**
- 7:00-8:30: TOC — DFA/NFA practice problems
- 8:30-9:00: Review tomorrow's exam syllabus

**Expected outcome:** Complete 2 assignments, cover 60% of DBMS exam syllabus.
Total focused study time: **5.5 hours** ✅`;
    }
    if (q.includes('expense') || q.includes('budget')) {
      return `## 💰 Expense Summary — December 2026

**Total Spent:** ₹3,755 of ₹8,000 budget
**Remaining:** ₹4,245 (53% left for 19 days)

**Category Breakdown:**
- 🍽️ Food: ₹1,670 (44%) — Highest spend
- 🚌 Transportation: ₹780 (21%)
- 📚 Books: ₹420 (11%)
- 🎪 Entertainment: ₹250 (7%)
- 📝 College Fees: ₹200 (5%)
- Other: ₹435 (12%)

**AI Insight:** At current pace, you'll spend ~₹6,200 this month — within budget! 
Consider reducing food expenses by ₹200/week (cook 2 extra meals).`;
    }
    if (q.includes('goal')) {
      return `## 🎯 Goals Progress

**CGPA 9.0 by Sem 6:** 8.4 → 9.0 needed
- Required: Score 9.5+ SGPA this semester
- Current trajectory: 7.6 SGPA → ⚠️ Behind target
- Action: Focus on TOC and OS to close the gap

**LeetCode 500 Problems:** 312/500 (62%)
- 188 problems remaining
- Solve 5 problems/day to reach goal by March 2027

**3 AWS Certifications:** 1/3 complete
- Next suggested: AWS Solutions Architect Associate
- Study time needed: ~80 hours
- Suggested start: After semester exams (Jan 2027)

**Overall progress: 🟡 On track but needs acceleration in academics**`;
    }
    return `I've analyzed your profile across all modules. Here's a quick summary:

**📊 Current Status:**
- SGPA: 7.6 | CGPA: 8.4
- Pending tasks: 7 (2 overdue)
- Budget: 47% utilized
- Goals: Mixed progress

**⚡ Top 3 Actions for Today:**
1. Submit the overdue SRS assignment immediately
2. Start DBMS exam revision (exam in 2 days)
3. Block time for TOC study — highest risk subject

Need me to create a detailed recovery plan or dive deeper into any area?`;
  }

  async function playBriefing() {
    setAudioPlaying(true);
    try {
      const res = await axios.post('/api/voice/briefing', { student_id: 'demo_student' }, { responseType: 'blob', timeout: 15000 });
      const url = URL.createObjectURL(res.data);
      const audio = new Audio(url);
      audio.onended = () => setAudioPlaying(false);
      audio.play();
    } catch {
      setTimeout(() => setAudioPlaying(false), 3000);
    }
  }

  return (
    <div className="fade-in-up" style={{ maxWidth: 1100, height: 'calc(100vh - 120px)', display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div className="flex items-center justify-between">
        <div>
          <h2 style={{ fontSize: 20, fontWeight: 700, color: '#f1f5f9' }}>Campus Copilot</h2>
          <p style={{ fontSize: 13, color: '#64748b' }}>Autonomous AI agent powered by Amazon Bedrock · Tool calling enabled</p>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={playBriefing} className="btn-secondary flex items-center gap-2" disabled={audioPlaying}>
            {audioPlaying ? (
              <><div className="waveform"><span /><span /><span /><span /><span /></div> Playing...</>
            ) : (
              <><Volume2 size={13} /> Voice Briefing</>
            )}
          </button>
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg" style={{ background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.2)' }}>
            <div className="w-2 h-2 rounded-full" style={{ background: '#10b981' }} />
            <span style={{ fontSize: 12, color: '#6ee7b7', fontWeight: 600 }}>Bedrock Active</span>
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 280px', gap: 16, flex: 1, minHeight: 0 }}>
        {/* Chat */}
        <div className="stat-card flex flex-col" style={{ gap: 0, padding: 0, overflow: 'hidden' }}>
          <div style={{ flex: 1, overflowY: 'auto', padding: 20 }}>
            {messages.map((m, i) => (
              <div key={i} className={`flex gap-3 mb-5 ${m.role === 'user' ? 'flex-row-reverse' : ''}`}>
                <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: m.role === 'assistant' ? 'linear-gradient(135deg,#7c3aed,#06b6d4)' : 'rgba(255,255,255,0.08)' }}>
                  {m.role === 'assistant' ? <Bot size={14} color="white" /> : <span style={{ fontSize: 12, fontWeight: 700 }}>AM</span>}
                </div>
                <div style={{ maxWidth: '80%' }}>
                  {m.thinking ? (
                    <div className="flex items-center gap-2 p-3 rounded-xl" style={{ background: 'rgba(255,255,255,0.03)' }}>
                      <Loader size={13} className="animate-spin" style={{ color: '#7c3aed' }} />
                      <span style={{ fontSize: 12, color: '#64748b' }}>Campus Copilot is thinking...</span>
                    </div>
                  ) : (
                    <div className={`p-3 rounded-xl ${m.role === 'user' ? '' : ''}`} style={{ background: m.role === 'user' ? 'rgba(124,58,237,0.15)' : 'rgba(255,255,255,0.03)', border: `1px solid ${m.role === 'user' ? 'rgba(124,58,237,0.3)' : 'rgba(255,255,255,0.05)'}` }}>
                      <div style={{ fontSize: 13, color: '#e2e8f0', lineHeight: 1.6, whiteSpace: 'pre-wrap' }} dangerouslySetInnerHTML={{ __html: m.content.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/## (.*)/g, '<div style="font-size:14px;font-weight:700;color:#a78bfa;margin-bottom:6px">$1</div>').replace(/\*(.*?)\*/g, '<em style="color:#94a3b8">$1</em>') }} />
                    </div>
                  )}
                  <div style={{ fontSize: 10, color: '#475569', marginTop: 4, textAlign: m.role === 'user' ? 'right' : 'left' }}>
                    {new Date(m.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </div>
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick prompts */}
          <div style={{ padding: '12px 20px', borderTop: '1px solid rgba(255,255,255,0.05)', display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            {QUICK_PROMPTS.map(p => (
              <button key={p} onClick={() => sendMessage(p)} className="btn-secondary" style={{ fontSize: 11, padding: '4px 10px' }}>{p}</button>
            ))}
          </div>

          {/* Input */}
          <div style={{ padding: '12px 20px', borderTop: '1px solid rgba(255,255,255,0.05)', display: 'flex', gap: 8 }}>
            <input
              className="input-dark flex-1"
              placeholder="Ask Campus Copilot anything about your student life..."
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && !e.shiftKey && sendMessage()}
              disabled={loading}
            />
            <button onClick={() => sendMessage()} className="btn-primary" style={{ padding: '8px 14px', flexShrink: 0 }} disabled={loading}>
              {loading ? <Loader size={14} className="animate-spin" /> : <Send size={14} />}
            </button>
          </div>
        </div>

        {/* Tools Panel */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div className="stat-card">
            <div style={{ fontSize: 12, fontWeight: 700, color: '#94a3b8', marginBottom: 10 }}>AGENT TOOLS</div>
            {tools.length === 0 ? (
              <div style={{ fontSize: 12, color: '#475569', textAlign: 'center', padding: '20px 0' }}>
                <Zap size={20} style={{ color: '#475569', margin: '0 auto 8px' }} />
                Tools activate when you send a message
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                {tools.map((t, i) => (
                  <div key={i} className="flex items-center gap-2 p-2 rounded-lg" style={{ background: 'rgba(255,255,255,0.03)' }}>
                    {t.status === 'running' && <Loader size={12} className="animate-spin" style={{ color: '#7c3aed', flexShrink: 0 }} />}
                    {t.status === 'done' && <CheckCircle size={12} style={{ color: '#10b981', flexShrink: 0 }} />}
                    {t.status === 'pending' && <div className="w-3 h-3 rounded-full flex-shrink-0" style={{ background: '#475569' }} />}
                    <div>
                      <div style={{ fontSize: 10, fontWeight: 600, color: '#f1f5f9', fontFamily: 'monospace' }}>{t.name}()</div>
                      {t.result && <div style={{ fontSize: 10, color: '#64748b' }}>{t.result}</div>}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="stat-card">
            <div style={{ fontSize: 12, fontWeight: 700, color: '#94a3b8', marginBottom: 10 }}>CAPABILITIES</div>
            {[
              '🎓 Academic analysis',
              '📋 Task management',
              '💰 Expense tracking',
              '⏱️ Time optimization',
              '🏆 Achievement tracking',
              '📅 Conflict detection',
              '🎯 Goal monitoring',
              '🔊 Voice briefings',
              '💾 Memory persistence',
            ].map(c => (
              <div key={c} style={{ fontSize: 11, color: '#64748b', marginBottom: 5, display: 'flex', alignItems: 'center', gap: 6 }}>
                <span>{c}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
