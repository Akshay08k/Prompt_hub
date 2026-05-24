import { useState } from 'react';
import { BookOpen, FileCode, Layers, Check } from 'lucide-react';
import PromptHubWorkspace from './components/PromptHubWorkspace';
import StarterGeneratorWorkspace from './components/StarterGeneratorWorkspace';

export default function App() {
  const [activeTab, setActiveTab] = useState('prompt-hub');
  const [toastMessage, setToastMessage] = useState('');

  const showToast = (message) => {
    setToastMessage(message);
    setTimeout(() => setToastMessage(''), 2500);
  };

  return (
    <div className="app-container">
      <aside className="sidebar">
        <div className="sidebar-header">
          <div className="sidebar-logo">P</div>
          <div className="sidebar-title">Prompt Hub MVP</div>
        </div>

        <nav className="sidebar-nav">
          <button
            className={`nav-item ${activeTab === 'prompt-hub' ? 'active' : ''}`}
            onClick={() => setActiveTab('prompt-hub')}
          >
            <BookOpen size={16} /> Prompt Templates
          </button>

          <button
            className={`nav-item ${activeTab === 'starter-generator' ? 'active' : ''}`}
            onClick={() => setActiveTab('starter-generator')}
          >
            <FileCode size={16} /> Starter Generator
          </button>

          <button
            className={`nav-item ${activeTab === 'platform' ? 'active' : ''}`}
            onClick={() => setActiveTab('platform')}
          >
            <Layers size={16} /> Governance & Delivery
          </button>
        </nav>

        <div className="sidebar-footer">
          <div className="sidebar-meta">
            <span>MVP v2.0.0</span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
              <span className="pulse-indicator" style={{ backgroundColor: '#ffffff' }} /> Active
            </span>
          </div>
        </div>
      </aside>

      <main className="main-content">
        {activeTab === 'prompt-hub' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div className="section-header">
              <h2 className="section-title">Prompt Hub</h2>
              <p className="section-desc">
                Search, create, edit, moderate, fork, and rate prompt templates with placeholder rendering and one-click full prompt copy.
              </p>
            </div>
            <PromptHubWorkspace onShowToast={showToast} />
          </div>
        )}

        {activeTab === 'starter-generator' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div className="section-header">
              <h2 className="section-title">Project Starter Generator</h2>
              <p className="section-desc">
                Configure stack presets and feature matrix options, then resolve latest-compatible dependencies through backend-style guardrails.
              </p>
            </div>
            <StarterGeneratorWorkspace onShowToast={showToast} />
          </div>
        )}

        {activeTab === 'platform' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div className="section-header">
              <h2 className="section-title">Governance, Quality, and Phased Delivery</h2>
              <p className="section-desc">
                Implementation status mapped to MVP priorities and staged rollout strategy.
              </p>
            </div>

            <div className="card" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <h4 className="card-title">Governance & Community Signals</h4>
                <span className="badge">Template moderation states: pending / approved / rejected</span>
                <span className="badge">Contribution model: create, edit, fork, improve</span>
                <span className="badge">Usage-based trending: rating + uses + forks</span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <h4 className="card-title">Phased Delivery</h4>
                <span className="badge badge-white"><Check size={11} /> Phase 1: Prompt Hub + placeholders + copy</span>
                <span className="badge badge-white"><Check size={11} /> Phase 2: Starter presets + feature matrix + export</span>
                <span className="badge badge-white"><Check size={11} /> Phase 3 foundation: version resolver service + compatibility rules</span>
              </div>
            </div>
          </div>
        )}
      </main>

      {toastMessage && (
        <div className="toast">
          <Check size={14} /> {toastMessage}
        </div>
      )}
    </div>
  );
}
