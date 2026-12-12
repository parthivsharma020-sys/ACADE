import { useState, useEffect } from 'react';
import { X, CheckCircle, XCircle, Loader, Cloud } from 'lucide-react';
import axios from 'axios';

interface Props { onClose: () => void; }

interface ServiceStatus {
  name: string;
  key: string;
  status: 'checking' | 'connected' | 'demo' | 'error';
  detail: string;
  icon: string;
}

const SERVICES: ServiceStatus[] = [
  { name: 'Amazon Bedrock', key: 'bedrock', status: 'checking', detail: 'AI reasoning & tool calling', icon: '🧠' },
  { name: 'Amazon DynamoDB', key: 'dynamodb', status: 'checking', detail: 'Student data persistence', icon: '🗄️' },
  { name: 'Amazon S3', key: 's3', status: 'checking', detail: 'Cloud media vault storage', icon: '📦' },
  { name: 'Amazon Polly', key: 'polly', status: 'checking', detail: 'Text-to-speech briefings', icon: '🔊' },
  { name: 'Amazon Cognito', key: 'cognito', status: 'checking', detail: 'User authentication', icon: '🔐' },
  { name: 'Amazon Textract', key: 'textract', status: 'checking', detail: 'Certificate text extraction', icon: '📄' },
];

export default function AWSStatus({ onClose }: Props) {
  const [services, setServices] = useState<ServiceStatus[]>(SERVICES);
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    checkServices();
  }, []);

  async function checkServices() {
    for (let i = 0; i < SERVICES.length; i++) {
      await new Promise(r => setTimeout(r, 300 + i * 200));
      try {
        const res = await axios.get(`/api/aws-status/${SERVICES[i].key}`, { timeout: 3000 });
        setServices(prev => prev.map((s, idx) =>
          idx === i ? { ...s, status: res.data.connected ? 'connected' : 'demo', detail: res.data.detail || s.detail } : s
        ));
      } catch {
        setServices(prev => prev.map((s, idx) =>
          idx === i ? { ...s, status: 'demo' } : s
        ));
      }
    }
    setChecked(true);
  }

  const statusIcon = (s: ServiceStatus) => {
    if (s.status === 'checking') return <Loader size={14} className="animate-spin" style={{ color: '#f59e0b' }} />;
    if (s.status === 'connected') return <CheckCircle size={14} style={{ color: '#10b981' }} />;
    if (s.status === 'demo') return <Cloud size={14} style={{ color: '#06b6d4' }} />;
    return <XCircle size={14} style={{ color: '#ef4444' }} />;
  };

  const statusLabel = (s: ServiceStatus) => {
    if (s.status === 'checking') return { text: 'Checking...', color: '#f59e0b' };
    if (s.status === 'connected') return { text: 'Connected', color: '#10b981' };
    if (s.status === 'demo') return { text: 'Demo Mode', color: '#06b6d4' };
    return { text: 'Error', color: '#ef4444' };
  };

  return (
    <div className="glass" style={{ width: 460, borderRadius: 16, padding: 24 }}>
      <div className="flex items-center justify-between mb-5">
        <div>
          <div style={{ fontWeight: 700, fontSize: 15, color: '#f1f5f9' }}>AWS Service Status</div>
          <div style={{ fontSize: 12, color: '#64748b', marginTop: 2 }}>Real-time connection health check</div>
        </div>
        <button onClick={onClose} className="btn-secondary" style={{ padding: '6px 8px' }}><X size={14} /></button>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {services.map(s => {
          const lbl = statusLabel(s);
          return (
            <div key={s.key} className="flex items-center gap-3 p-3 rounded-xl" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.05)' }}>
              <span style={{ fontSize: 20 }}>{s.icon}</span>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: '#f1f5f9' }}>{s.name}</div>
                <div style={{ fontSize: 11, color: '#64748b' }}>{s.detail}</div>
              </div>
              <div className="flex items-center gap-1.5">
                {statusIcon(s)}
                <span style={{ fontSize: 11, fontWeight: 600, color: lbl.color }}>{lbl.text}</span>
              </div>
            </div>
          );
        })}
      </div>

      {checked && (
        <div className="mt-4 p-3 rounded-xl" style={{ background: 'rgba(6,182,212,0.08)', border: '1px solid rgba(6,182,212,0.2)' }}>
          <div style={{ fontSize: 12, color: '#67e8f9' }}>
            <strong>Demo Mode Active:</strong> All features work with synthetic data. Connect AWS credentials in <code>.env</code> to enable live cloud services.
          </div>
        </div>
      )}
    </div>
  );
}
