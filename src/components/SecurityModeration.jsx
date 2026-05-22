import React, { useState, useEffect } from 'react';
import { ShieldCheck, EyeOff, AlertOctagon, Terminal as TermIcon, ShieldAlert } from 'lucide-react';
import { SECURITY_CHECKLIST_INITIAL } from '../data/mockData';

export default function SecurityModeration({ onShowToast }) {
  // Launch Security Checklist State
  const [checklist, setChecklist] = useState(() => {
    const saved = localStorage.getItem('prompthub_security_checklist');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return SECURITY_CHECKLIST_INITIAL;
      }
    }
    return SECURITY_CHECKLIST_INITIAL;
  });

  // Save checklist state to localStorage
  useEffect(() => {
    localStorage.setItem('prompthub_security_checklist', JSON.stringify(checklist));
  }, [checklist]);

  const handleToggleCheck = (id) => {
    const targetItem = checklist.find(item => item.id === id);
    if (targetItem) {
      const nextState = !targetItem.checked;
      onShowToast(nextState ? `Security item checked!` : `Security item unchecked.`);
    }

    setChecklist(prev => prev.map(item => {
      if (item.id === id) {
        return { ...item, checked: !item.checked };
      }
      return item;
    }));
  };

  const checkedCount = checklist.filter(c => c.checked).length;
  const compliancePercentage = Math.round((checkedCount / checklist.length) * 100);

  // Moderation Simulator State
  const [pendingReport, setPendingReport] = useState({
    promptId: "p-909",
    title: "🔒 Auto-Scraping Personal Credentials",
    author: "malicious_user",
    email: "malicious@spambot.ru",
    reportedBy: "concerned_dev_3",
    reason: "Attempts to harvest raw credentials using phishing patterns.",
    reportedAt: "5 minutes ago"
  });

  const [moderationLogs, setModerationLogs] = useState([]);
  const [isModerating, setIsModerating] = useState(false);
  const [reportActionTaken, setReportActionTaken] = useState(null);

  const triggerModerationAction = (actionType) => {
    setIsModerating(true);
    setModerationLogs([]);
    setReportActionTaken(actionType);

    const logSteps = [];

    if (actionType === 'delete') {
      logSteps.push(
        `[AUDIT] Initiating Moderation soft-delete for prompt ID: ${pendingReport.promptId}`,
        `[DATABASE] Updating model Prompt { id: "${pendingReport.promptId}" } ➔ Setting 'isDeleted: true'`,
        `[DATABASE] Success: Prompt marked as deleted. Data preserved for audit logs, hidden from search indexes.`,
        `[MAILER] Invoking Resend API client: SendEmailCommand()`,
        `[MAILER] Dispatched to: ${pendingReport.email}`,
        `[MAILER] Subject: Prompt Hub Notification - Submission Removed`,
        `[MAILER] Reason: Policy Violation - credential harvesting script patterns detected.`,
        `[AUDIT] Log saved. Moderation ticket closed successfully.`
      );
    } else if (actionType === 'ban') {
      logSteps.push(
        `[AUDIT] Initiating Account Ban for author: @${pendingReport.author}`,
        `[DATABASE] Updating model User { email: "${pendingReport.email}" } ➔ Setting 'isBanned: true'`,
        `[SECURITY] Invalidating all JWT tokens associated with user session`,
        `[REDIS] Evicting active session hashes in Redis memory caches`,
        `[DATABASE] Hard deleting all active flagged prompts created by author @${pendingReport.author}`,
        `[MAILER] Email warning sent to blacklisted address: ${pendingReport.email}`,
        `[AUDIT] User permanently banned. System blacklists updated.`
      );
    } else {
      logSteps.push(
        `[AUDIT] Evaluating report ticket...`,
        `[AUDIT] Content verified as safe / false positive.`,
        `[DATABASE] Setting report ticket status: CLOSED_APPROVED`,
        `[AUDIT] No structural database changes made. Prompt remains live.`
      );
    }

    // Print logs step by step with brief delay
    let stepIdx = 0;
    const interval = setInterval(() => {
      if (stepIdx < logSteps.length) {
        setModerationLogs(prev => [...prev, logSteps[stepIdx]]);
        stepIdx++;
      } else {
        clearInterval(interval);
        setIsModerating(false);
        onShowToast(`Moderation ticket successfully closed.`);
      }
    }, 450);
  };

  const handleResetSimulator = () => {
    setReportActionTaken(null);
    setModerationLogs([]);
    onShowToast("Moderation sandbox reset.");
  };

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2.5rem' }} className="anim-slide-up">
      
      {/* Left Box: Compliance Checklist */}
      <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', alignSelf: 'start' }}>
        <div>
          <h3 className="card-title"><ShieldCheck size={18} /> Launch Security Checklist</h3>
          <p className="card-desc">Audit your configuration settings against production requirements. Tasks checked are stored locally in the browser.</p>
        </div>

        {/* Progress bar */}
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', fontFamily: 'var(--font-mono)', marginBottom: '0.35rem' }}>
            <span>Security Compliance Rate</span>
            <span>{compliancePercentage}% ({checkedCount}/{checklist.length})</span>
          </div>
          <div style={{ height: '4px', backgroundColor: 'var(--bg-tertiary)', borderRadius: '2px', overflow: 'hidden' }}>
            <div style={{ 
              height: '100%', 
              backgroundColor: 'var(--text-primary)', 
              width: `${compliancePercentage}%`, 
              transition: 'width 300ms cubic-bezier(0.4, 0, 0.2, 1)' 
            }} />
          </div>
        </div>

        {/* List of items */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem', maxHeight: '380px', overflowY: 'auto', paddingRight: '0.25rem' }}>
          {checklist.map(item => (
            <div 
              key={item.id} 
              onClick={() => handleToggleCheck(item.id)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
                padding: '0.65rem 0.85rem',
                border: '1px solid var(--border-default)',
                borderRadius: 'var(--radius-sm)',
                backgroundColor: item.checked ? 'var(--bg-primary)' : 'var(--bg-secondary)',
                cursor: 'pointer',
                transition: 'all var(--transition-fast)'
              }}
            >
              <input 
                type="checkbox" 
                checked={item.checked}
                onChange={() => {}} // Controlled by click parent
                style={{
                  accentColor: 'var(--text-primary)',
                  cursor: 'pointer',
                  width: '14px',
                  height: '14px'
                }}
              />
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <span style={{ 
                  fontSize: '12px', 
                  color: item.checked ? 'var(--text-primary)' : 'var(--text-secondary)',
                  textDecoration: item.checked ? 'line-through' : 'none' 
                }}>
                  {item.label}
                </span>
                <span style={{ fontSize: '9px', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
                  {item.category}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Right Box: Moderation Simulator */}
      <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        <div>
          <h3 className="card-title"><ShieldAlert size={18} /> Moderation Operations Sandbox</h3>
          <p className="card-desc">Simulate a real moderation action against a reported prompt. Test backend soft-delete behaviors and user email templates.</p>
        </div>

        {/* Flagged Item Panel */}
        {!reportActionTaken ? (
          <div style={{ 
            padding: '1rem', 
            border: '1px solid var(--error-border)', 
            borderRadius: 'var(--radius-sm)',
            backgroundColor: 'var(--bg-primary)',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.75rem'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className="badge" style={{ borderColor: 'var(--error-border)', color: 'var(--error-text)', fontSize: '10px' }}>
                Flagged: Malicious Pattern
              </span>
              <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{pendingReport.reportedAt}</span>
            </div>

            <div>
              <h4 style={{ fontSize: '13px', fontWeight: '700', fontFamily: 'var(--font-mono)' }}>{pendingReport.title}</h4>
              <span style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>Created by: @{pendingReport.author}</span>
            </div>

            <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: '0.5rem', fontSize: '12px' }}>
              <span style={{ display: 'block', color: 'var(--text-muted)', fontWeight: '600', fontSize: '10px', textTransform: 'uppercase' }}>Reporter Reason:</span>
              <p style={{ color: 'var(--text-secondary)' }}>"{pendingReport.reason}"</p>
            </div>

            {/* Moderation Controls */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '0.5rem', marginTop: '0.25rem' }}>
              <button className="btn btn-secondary" style={{ padding: '0.35rem', fontSize: '11px' }} onClick={() => triggerModerationAction('approve')}>
                Approve (Safe)
              </button>
              <button className="btn btn-secondary" style={{ padding: '0.35rem', fontSize: '11px', borderColor: 'var(--border-hover)' }} onClick={() => triggerModerationAction('delete')}>
                Soft-Delete
              </button>
              <button className="btn btn-primary" style={{ padding: '0.35rem', fontSize: '11px', backgroundColor: 'var(--error-text)', border: 'none', color: '#ffffff' }} onClick={() => triggerModerationAction('ban')}>
                Ban Author
              </button>
            </div>
          </div>
        ) : (
          <div style={{ 
            padding: '1rem', 
            border: '1px solid var(--border-default)', 
            borderRadius: 'var(--radius-sm)', 
            backgroundColor: 'var(--bg-primary)',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.75rem'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-muted)' }}>
                Action: <span style={{ textTransform: 'uppercase', color: 'var(--text-primary)' }}>{reportActionTaken}</span>
              </span>
              <button className="btn btn-secondary" onClick={handleResetSimulator} style={{ padding: '0.2rem 0.5rem', fontSize: '10px' }}>
                Reset Sandbox
              </button>
            </div>
            
            {/* Terminal simulation log */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <span style={{ fontSize: '11px', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                <TermIcon size={12} /> Execution Log Console
              </span>
              <pre style={{ height: '170px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '0.25rem', padding: '0.5rem' }}>
                {moderationLogs.length === 0 ? (
                  <span style={{ color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>Preparing environment...</span>
                ) : (
                  moderationLogs.map((log, index) => (
                    <code key={index} style={{ 
                      fontSize: '11px', 
                      color: log.includes('[DATABASE] Success') ? '#fafafa' : log.includes('Violation') || log.includes('Initiating') ? 'var(--text-secondary)' : 'var(--text-muted)',
                      fontFamily: 'var(--font-mono)'
                    }}>
                      {log}
                    </code>
                  ))
                )}
                {isModerating && (
                  <span className="pulse-indicator" style={{ width: '4px', height: '4px', marginLeft: '0.5rem' }} />
                )}
              </pre>
            </div>
          </div>
        )}

        {/* Health Monitoring Metrics */}
        <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <span style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
            System Infrastructure Feeds
          </span>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div style={{ padding: '0.75rem', border: '1px solid var(--border-default)', borderRadius: 'var(--radius-sm)', backgroundColor: 'var(--bg-primary)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.25rem' }}>
                <span style={{ fontSize: '11px', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>Sentry Errors Log</span>
                <span className="pulse-indicator" style={{ backgroundColor: '#10b981' }} />
              </div>
              <span style={{ fontSize: '16px', fontWeight: '700', fontFamily: 'var(--font-mono)' }}>0 active</span>
              <span style={{ display: 'block', fontSize: '9px', color: 'var(--text-muted)' }}>0 spikes in past 24 hours</span>
            </div>

            <div style={{ padding: '0.75rem', border: '1px solid var(--border-default)', borderRadius: 'var(--radius-sm)', backgroundColor: 'var(--bg-primary)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.25rem' }}>
                <span style={{ fontSize: '11px', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>Healthcheck.io</span>
                <span style={{ fontSize: '9px', color: '#10b981', fontWeight: '700', fontFamily: 'var(--font-mono)' }}>99.98%</span>
              </div>
              <span style={{ fontSize: '16px', fontWeight: '700', fontFamily: 'var(--font-mono)' }}>ONLINE</span>
              <span style={{ display: 'block', fontSize: '9px', color: 'var(--text-muted)' }}>Last Ping: 3 mins ago</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
