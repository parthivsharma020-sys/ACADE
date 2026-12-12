import { useState } from 'react';
import { Plus, TrendingDown, Wallet } from 'lucide-react';
import { PieChart, Pie, Cell, Tooltip, BarChart, Bar, XAxis, YAxis, ResponsiveContainer } from 'recharts';
import { expenses as initialExpenses, monthlyBudget, getTotalExpenses } from '../store/demoData';
import type { Expense } from '../types';
import toast from 'react-hot-toast';

const CATEGORIES = ['Food', 'Transportation', 'College fees', 'Books', 'Stationery', 'Entertainment', 'Subscriptions', 'Hostel', 'Other'];
const COLORS = ['#7c3aed', '#06b6d4', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#14b8a6', '#94a3b8'];

export default function ExpenseManager() {
  const [expenses, setExpenses] = useState(initialExpenses);
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('Food');
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));

  const total = getTotalExpenses(expenses);
  const pct = Math.round((total / monthlyBudget) * 100);
  const remaining = monthlyBudget - total;

  const categoryTotals = CATEGORIES.map((cat, i) => ({
    name: cat,
    value: expenses.filter(e => e.category === cat).reduce((s, e) => s + e.amount, 0),
    fill: COLORS[i],
  })).filter(c => c.value > 0);

  function addExpense() {
    if (!title.trim() || !amount) return;
    const e: Expense = { id: `e${Date.now()}`, title, amount: parseFloat(amount), category, date };
    setExpenses(prev => [e, ...prev]);
    setTitle(''); setAmount('');
    toast.success(`₹${amount} expense added!`);
  }

  return (
    <div className="fade-in-up" style={{ maxWidth: 1100 }}>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 style={{ fontSize: 20, fontWeight: 700, color: '#f1f5f9' }}>Expense Manager</h2>
          <p style={{ fontSize: 13, color: '#64748b' }}>December 2026 · Monthly Budget: ₹{monthlyBudget.toLocaleString()}</p>
        </div>
        <div className="flex gap-3">
          <div className="stat-card" style={{ padding: '10px 20px', textAlign: 'center' }}>
            <div style={{ fontSize: 20, fontWeight: 800, color: '#fca5a5' }}>₹{total.toLocaleString()}</div>
            <div style={{ fontSize: 10, color: '#64748b' }}>Spent</div>
          </div>
          <div className="stat-card" style={{ padding: '10px 20px', textAlign: 'center' }}>
            <div style={{ fontSize: 20, fontWeight: 800, color: '#6ee7b7' }}>₹{remaining.toLocaleString()}</div>
            <div style={{ fontSize: 10, color: '#64748b' }}>Remaining</div>
          </div>
        </div>
      </div>

      {/* Budget bar */}
      <div className="stat-card mb-5">
        <div className="flex justify-between mb-2">
          <span style={{ fontSize: 12, color: '#94a3b8' }}>Monthly Budget Progress</span>
          <span style={{ fontSize: 12, fontWeight: 700, color: pct > 85 ? '#fca5a5' : '#f1f5f9' }}>{pct}%</span>
        </div>
        <div style={{ background: 'rgba(255,255,255,0.06)', borderRadius: 99, height: 10, overflow: 'hidden' }}>
          <div style={{ height: '100%', width: `${Math.min(pct, 100)}%`, borderRadius: 99, background: pct > 85 ? 'linear-gradient(90deg,#ef4444,#f97316)' : 'linear-gradient(90deg,#7c3aed,#06b6d4)', transition: 'width 0.5s ease' }} />
        </div>
        {pct > 80 && <div style={{ fontSize: 11, color: '#fca5a5', marginTop: 6 }}>⚠️ You've used {pct}% of your budget. Consider reducing entertainment spending.</div>}
      </div>

      {/* Add expense */}
      <div className="stat-card mb-5 flex gap-3 flex-wrap">
        <input className="input-dark" style={{ flex: 2, minWidth: 160 }} placeholder="Expense title..." value={title} onChange={e => setTitle(e.target.value)} />
        <input className="input-dark" type="number" style={{ flex: 1, minWidth: 100 }} placeholder="₹ Amount" value={amount} onChange={e => setAmount(e.target.value)} />
        <select className="input-dark" style={{ flex: 1, minWidth: 130 }} value={category} onChange={e => setCategory(e.target.value)}>
          {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
        <input className="input-dark" type="date" style={{ flex: 1, minWidth: 130 }} value={date} onChange={e => setDate(e.target.value)} />
        <button onClick={addExpense} className="btn-primary flex items-center gap-1" style={{ padding: '8px 14px', flexShrink: 0 }}>
          <Plus size={14} /> Add
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 20 }}>
        {/* Pie */}
        <div className="stat-card">
          <div style={{ fontSize: 13, fontWeight: 700, color: '#f1f5f9', marginBottom: 12 }}>Spending by Category</div>
          <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
            <div style={{ height: 180, width: 180, flexShrink: 0 }}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={categoryTotals} cx="50%" cy="50%" innerRadius={45} outerRadius={80} dataKey="value">
                    {categoryTotals.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                  </Pie>
                  <Tooltip formatter={(v: any) => [`₹${v}`, '']} contentStyle={{ background: '#111827', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 8, fontSize: 11 }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div style={{ flex: 1 }}>
              {categoryTotals.map((c, i) => (
                <div key={c.name} className="flex items-center gap-2 mb-2">
                  <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: COLORS[i % COLORS.length] }} />
                  <span style={{ fontSize: 11, color: '#94a3b8', flex: 1 }}>{c.name}</span>
                  <span style={{ fontSize: 11, fontWeight: 700, color: '#f1f5f9' }}>₹{c.value.toLocaleString()}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bar chart */}
        <div className="stat-card">
          <div style={{ fontSize: 13, fontWeight: 700, color: '#f1f5f9', marginBottom: 12 }}>Top Spending Categories</div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={categoryTotals.slice(0, 6)} layout="vertical">
              <XAxis type="number" tick={{ fontSize: 10, fill: '#64748b' }} />
              <YAxis type="category" dataKey="name" tick={{ fontSize: 10, fill: '#64748b' }} width={80} />
              <Tooltip formatter={(v: any) => [`₹${v}`, '']} contentStyle={{ background: '#111827', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 8, fontSize: 11 }} />
              <Bar dataKey="value" radius={[0, 4, 4, 0]}>
                {categoryTotals.slice(0, 6).map((_, i) => <Cell key={i} fill={COLORS[i]} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Transactions */}
      <div className="stat-card">
        <div style={{ fontSize: 13, fontWeight: 700, color: '#f1f5f9', marginBottom: 12 }}>Recent Transactions</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          {expenses.map((e, i) => (
            <div key={e.id} className="flex items-center gap-3 p-3 rounded-xl" style={{ background: 'rgba(255,255,255,0.02)' }}>
              <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: `${COLORS[CATEGORIES.indexOf(e.category) % COLORS.length]}20`, fontSize: 14 }}>
                {e.category === 'Food' ? '🍽️' : e.category === 'Transportation' ? '🚌' : e.category === 'Books' ? '📚' : e.category === 'Entertainment' ? '🎬' : '💳'}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 12, fontWeight: 600, color: '#f1f5f9' }}>{e.title}</div>
                <div style={{ fontSize: 11, color: '#64748b' }}>{e.category} · {e.date}</div>
              </div>
              <div style={{ fontSize: 14, fontWeight: 700, color: '#fca5a5' }}>-₹{e.amount.toLocaleString()}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
