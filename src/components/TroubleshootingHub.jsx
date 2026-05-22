import React, { useState } from 'react';
import { HelpCircle, ChevronDown, ChevronUp, AlertCircle, Sparkles } from 'lucide-react';
import { TROUBLESHOOTING_DATA } from '../data/mockData';

export default function TroubleshootingHub() {
  const [expandedId, setExpandedId] = useState('db-conn');

  const handleToggle = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <div className="card anim-slide-up" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div>
        <h3 className="card-title"><HelpCircle size={18} /> Troubleshooting & Common Errors</h3>
        <p className="card-desc">Quick reference for architectural gotchas, local database misconfigurations, CORS errors, and security issues.</p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        {TROUBLESHOOTING_DATA.map(err => {
          const isExpanded = expandedId === err.id;
          return (
            <div 
              key={err.id}
              style={{
                border: '1px solid',
                borderColor: isExpanded ? 'var(--border-focus)' : 'var(--border-default)',
                borderRadius: 'var(--radius-sm)',
                overflow: 'hidden',
                transition: 'all var(--transition-fast)'
              }}
            >
              {/* Header Tab */}
              <div 
                onClick={() => handleToggle(err.id)}
                style={{
                  padding: '1rem 1.25rem',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  cursor: 'pointer',
                  backgroundColor: 'var(--bg-secondary)'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <AlertCircle size={16} color={isExpanded ? 'var(--text-primary)' : 'var(--text-secondary)'} />
                  <span style={{ fontSize: '14px', fontWeight: '600', color: isExpanded ? 'var(--text-primary)' : 'var(--text-secondary)' }}>
                    {err.title}
                  </span>
                </div>
                {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
              </div>

              {/* Collapsible Content */}
              {isExpanded && (
                <div style={{ 
                  padding: '1.25rem', 
                  backgroundColor: 'var(--bg-primary)', 
                  borderTop: '1px solid var(--border-default)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '1rem',
                  animation: 'fadeIn var(--transition-fast) forwards'
                }}>
                  {/* Grid */}
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                      <div>
                        <span style={{ fontSize: '11px', fontWeight: '700', color: 'var(--text-muted)', display: 'block', textTransform: 'uppercase', fontFamily: 'var(--font-mono)' }}>
                          Symptom / Signature
                        </span>
                        <p style={{ fontSize: '12px', color: 'var(--error-text)', fontFamily: 'var(--font-mono)', marginTop: '0.15rem' }}>
                          {err.symptom}
                        </p>
                      </div>
                      <div>
                        <span style={{ fontSize: '11px', fontWeight: '700', color: 'var(--text-muted)', display: 'block', textTransform: 'uppercase', fontFamily: 'var(--font-mono)' }}>
                          Root Cause Analysis
                        </span>
                        <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginTop: '0.15rem' }}>
                          {err.cause}
                        </p>
                      </div>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                      <span style={{ fontSize: '11px', fontWeight: '700', color: 'var(--text-muted)', display: 'block', textTransform: 'uppercase', fontFamily: 'var(--font-mono)' }}>
                        Recommended Fix
                      </span>
                      <pre style={{ margin: 0, padding: '0.75rem', backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-subtle)' }}>
                        <code style={{ fontSize: '11px', color: 'var(--text-primary)', fontFamily: 'var(--font-mono)', whiteSpace: 'pre-wrap' }}>
                          {err.solution}
                        </code>
                      </pre>
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
