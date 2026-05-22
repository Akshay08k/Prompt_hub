import React, { useState } from 'react';
import { Terminal, Copy, Check, ChevronDown, ChevronUp } from 'lucide-react';
import { ONBOARDING_COMMANDS } from '../data/mockData';

export default function TimelineOnboarding({ onShowToast }) {
  const [activeStep, setActiveStep] = useState(1);
  const [copiedIndex, setCopiedIndex] = useState(null);

  const handleCopy = (cmd, index) => {
    navigator.clipboard.writeText(cmd);
    setCopiedIndex(index);
    onShowToast(`Step ${index + 1} command copied!`);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <div className="card anim-slide-up" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div>
        <h3 className="card-title"><Terminal size={18} /> Local Onboarding Guide</h3>
        <p className="card-desc">Follow this structured timeline sequentially to initialize PostgreSQL, Redis, compile schemas, and launch the platform locally.</p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {ONBOARDING_COMMANDS.map((item, idx) => {
          const isActive = activeStep === item.step;
          return (
            <div 
              key={item.step} 
              style={{
                display: 'flex',
                gap: '1rem',
                border: '1px solid',
                borderColor: isActive ? 'var(--border-focus)' : 'var(--border-default)',
                borderRadius: 'var(--radius-md)',
                padding: '1rem',
                backgroundColor: isActive ? 'var(--bg-primary)' : 'var(--bg-secondary)',
                transition: 'all var(--transition-fast)',
                cursor: 'pointer'
              }}
              onClick={() => setActiveStep(item.step)}
            >
              {/* Step indicator */}
              <div style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center'
              }}>
                <div style={{
                  width: '28px',
                  height: '28px',
                  borderRadius: '50%',
                  border: '1px solid',
                  borderColor: isActive ? 'var(--text-primary)' : 'var(--text-muted)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '12px',
                  fontWeight: '700',
                  color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)',
                  backgroundColor: isActive ? 'var(--bg-secondary)' : 'transparent',
                  fontFamily: 'var(--font-mono)'
                }}>
                  {item.step}
                </div>
                {idx < ONBOARDING_COMMANDS.length - 1 && (
                  <div style={{
                    width: '1px',
                    flexGrow: 1,
                    backgroundColor: 'var(--border-default)',
                    margin: '0.5rem 0'
                  }} />
                )}
              </div>

              {/* Step Content */}
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <h4 style={{ fontSize: '14px', fontWeight: '600', color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)' }}>
                    {item.title}
                  </h4>
                  {isActive ? <ChevronUp size={16} color="var(--text-muted)" /> : <ChevronDown size={16} color="var(--text-muted)" />}
                </div>

                {isActive && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginTop: '0.25rem' }}>
                    <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>{item.desc}</p>
                    <div style={{ position: 'relative' }}>
                      <pre style={{ margin: 0, padding: '0.75rem', backgroundColor: 'var(--bg-tertiary)' }}>
                        <code style={{ fontSize: '12px', color: 'var(--text-primary)', fontFamily: 'var(--font-mono)' }}>
                          {item.command}
                        </code>
                      </pre>
                      <button 
                        className="btn btn-secondary" 
                        onClick={(e) => {
                          e.stopPropagation();
                          handleCopy(item.command, idx);
                        }}
                        style={{
                          position: 'absolute',
                          right: '0.5rem',
                          top: '0.5rem',
                          padding: '0.25rem 0.5rem',
                          fontSize: '11px'
                        }}
                      >
                        {copiedIndex === idx ? <Check size={12} /> : <Copy size={12} />}
                        {copiedIndex === idx ? 'Copied' : 'Copy'}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
