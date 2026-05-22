import React, { useState, useEffect } from 'react';
import { Copy, Check, FileCode, Sliders } from 'lucide-react';
import { ENVIRONMENT_TEMPLATES } from '../data/mockData';

export default function EnvGenerator({ onShowToast }) {
  const [activeTab, setActiveTab] = useState('frontend');
  const [copied, setCopied] = useState(false);
  
  // Local state for env values to make it interactive
  const [frontendVars, setFrontendVars] = useState({
    NEXT_PUBLIC_API_URL: 'http://localhost:3001',
    NEXT_PUBLIC_GOOGLE_CLIENT_ID: 'your_google_client_id_placeholder_123'
  });
  
  const [backendVars, setBackendVars] = useState({
    DATABASE_URL: 'postgresql://user:password@localhost:5432/prompt_hub',
    REDIS_URL: 'redis://localhost:6379',
    JWT_SECRET: 'jwt_secure_monochrome_super_secret_key_32_chars',
    GOOGLE_CLIENT_ID: 'your_google_client_id_placeholder_123',
    GOOGLE_CLIENT_SECRET: 'your_google_client_secret_placeholder_456',
    RESEND_API_KEY: 're_monochrome_key_789',
    NODE_ENV: 'development',
    PORT: '3001'
  });

  const getEnvString = () => {
    if (activeTab === 'frontend') {
      return Object.entries(frontendVars)
        .map(([k, v]) => `${k}=${v}`)
        .join('\n');
    } else {
      return Object.entries(backendVars)
        .map(([k, v]) => `${k}=${v}`)
        .join('\n');
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(getEnvString());
    setCopied(true);
    onShowToast(`Copied ${activeTab === 'frontend' ? '.env.local' : '.env'} to clipboard!`);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleFrontendChange = (key, val) => {
    setFrontendVars(prev => ({ ...prev, [key]: val }));
  };

  const handleBackendChange = (key, val) => {
    setBackendVars(prev => ({ ...prev, [key]: val }));
  };

  return (
    <div className="card anim-slide-up" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div>
        <h3 className="card-title"><FileCode size={18} /> Environment Config Generator</h3>
        <p className="card-desc">Generate ready-to-use local environment configs. Modify values below to instantly update the output template.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
        {/* Left Side: Editors */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <div className="tab-container" style={{ marginBottom: '0.5rem' }}>
            <button 
              className={`tab-btn ${activeTab === 'frontend' ? 'active' : ''}`}
              onClick={() => setActiveTab('frontend')}
            >
              Frontend (.env.local)
            </button>
            <button 
              className={`tab-btn ${activeTab === 'backend' ? 'active' : ''}`}
              onClick={() => setActiveTab('backend')}
            >
              Backend (.env)
            </button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', maxHeight: '350px', overflowY: 'auto', paddingRight: '0.5rem' }}>
            {activeTab === 'frontend' ? (
              Object.entries(frontendVars).map(([key, val]) => (
                <div key={key} style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                  <label style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--text-secondary)' }}>{key}</label>
                  <input 
                    type="text" 
                    className="input" 
                    value={val} 
                    onChange={(e) => handleFrontendChange(key, e.target.value)}
                    style={{ fontFamily: 'var(--font-mono)', fontSize: '12px' }}
                  />
                </div>
              ))
            ) : (
              Object.entries(backendVars).map(([key, val]) => (
                <div key={key} style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                  <label style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--text-secondary)' }}>{key}</label>
                  <input 
                    type="text" 
                    className="input" 
                    value={val} 
                    onChange={(e) => handleBackendChange(key, e.target.value)}
                    style={{ fontFamily: 'var(--font-mono)', fontSize: '12px' }}
                  />
                </div>
              ))
            )}
          </div>
        </div>

        {/* Right Side: Output */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', position: 'relative' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '12px', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
              {activeTab === 'frontend' ? 'frontend/.env.local' : 'backend/.env'}
            </span>
            <button className="btn btn-secondary" onClick={handleCopy} style={{ padding: '0.35rem 0.65rem', fontSize: '12px' }}>
              {copied ? <Check size={14} /> : <Copy size={14} />}
              {copied ? 'Copied' : 'Copy'}
            </button>
          </div>
          <pre style={{ margin: 0, height: '100%', minHeight: '260px', display: 'flex', overflowY: 'auto' }}>
            <code style={{ whiteSpace: 'pre', color: 'var(--text-primary)', fontFamily: 'var(--font-mono)', fontSize: '12px' }}>
              {getEnvString()}
            </code>
          </pre>
        </div>
      </div>
    </div>
  );
}
