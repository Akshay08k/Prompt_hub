import React, { useState, useEffect } from 'react';
import { 
  Terminal, 
  Settings, 
  Database, 
  TrendingUp, 
  Network, 
  ShieldCheck, 
  Tag, 
  HelpCircle, 
  Clock, 
  BookOpen, 
  Users, 
  FileCode, 
  Check, 
  AlertCircle,
  Play
} from 'lucide-react';

// Import Custom Components
import EnvGenerator from './components/EnvGenerator';
import TimelineOnboarding from './components/TimelineOnboarding';
import DbSchemaExplorer from './components/DbSchemaExplorer';
import TrendingPlayground from './components/TrendingPlayground';
import ApiSandbox from './components/ApiSandbox';
import SecurityModeration from './components/SecurityModeration';
import CategoriesTags from './components/CategoriesTags';
import TroubleshootingHub from './components/TroubleshootingHub';

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [toastMessage, setToastMessage] = useState(null);
  
  // Launch countdown state (3 weeks target)
  const [timeLeft, setTimeLeft] = useState({ days: 21, hours: 14, minutes: 29, seconds: 45 });

  // Core loop interactive stage selection
  const [activeLoopStage, setActiveLoopStage] = useState('Search');

  // Trigger floating notifications
  const showToast = (message) => {
    setToastMessage(message);
    setTimeout(() => {
      setToastMessage(null);
    }, 2500);
  };

  // Launch countdown decrementer
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        } else if (prev.days > 0) {
          return { days: prev.days - 1, hours: 23, minutes: 59, seconds: 59 };
        }
        clearInterval(timer);
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const CORE_LOOP_STAGES = {
    Search: "Engineered with a high-performance vector search combined with full-text queries, supporting immediate keyword index lookups.",
    Find: "Instantly display highly structured prompts categorized with custom cards, detailing author, age, categories, and tags.",
    Copy: "One-click clipboard bindings that track client interactions without transmitting credentials or exposing private strings.",
    Use: "Easily integrate copied snippets directly into user pipelines (ChatGPT, Claude, Custom LLM APIs) with formatting options.",
    Share: "Empower members to fork prompts, contribute comments, and publish edits, triggering notifications for original creators."
  };

  const KEY_STATS_METRICS = [
    { label: "Active User Ratio", target: "DAU/WAU/MAU", desc: "Monitor daily, weekly, and monthly growth velocities." },
    { label: "Daily Prompts Created", target: "50+ new prompts/day", desc: "Direct gauge of content creation vitality." },
    { label: "Community Engagement", target: "likes, forks, comments", desc: "Key triggers for trending weights decay." },
    { label: "Day 1 Retention Goal", target: "35% active after D1", desc: "Primary focus for our post-MVP launch phase." }
  ];

  return (
    <div className="app-container">
      {/* Sidebar Navigation */}
      <aside className="sidebar">
        <div className="sidebar-header">
          <div className="sidebar-logo">P</div>
          <div className="sidebar-title">Prompt Hub</div>
        </div>

        <nav className="sidebar-nav">
          <div 
            className={`nav-item ${activeTab === 'home' ? 'active' : ''}`}
            onClick={() => setActiveTab('home')}
          >
            <BookOpen size={16} /> Overview Portal
          </div>
          
          <div 
            className={`nav-item ${activeTab === 'setup' ? 'active' : ''}`}
            onClick={() => setActiveTab('setup')}
          >
            <Terminal size={16} /> Onboarding Guide
          </div>

          <div 
            className={`nav-item ${activeTab === 'envs' ? 'active' : ''}`}
            onClick={() => setActiveTab('envs')}
          >
            <FileCode size={16} /> Env Variables
          </div>

          <div 
            className={`nav-item ${activeTab === 'database' ? 'active' : ''}`}
            onClick={() => setActiveTab('database')}
          >
            <Database size={16} /> Schema Map
          </div>

          <div 
            className={`nav-item ${activeTab === 'trending' ? 'active' : ''}`}
            onClick={() => setActiveTab('trending')}
          >
            <TrendingUp size={16} /> Trending Sandbox
          </div>

          <div 
            className={`nav-item ${activeTab === 'api' ? 'active' : ''}`}
            onClick={() => setActiveTab('api')}
          >
            <Network size={16} /> API Playground
          </div>

          <div 
            className={`nav-item ${activeTab === 'security' ? 'active' : ''}`}
            onClick={() => setActiveTab('security')}
          >
            <ShieldCheck size={16} /> Security & Moderation
          </div>

          <div 
            className={`nav-item ${activeTab === 'categories' ? 'active' : ''}`}
            onClick={() => setActiveTab('categories')}
          >
            <Tag size={16} /> Catalog & Tags
          </div>

          <div 
            className={`nav-item ${activeTab === 'errors' ? 'active' : ''}`}
            onClick={() => setActiveTab('errors')}
          >
            <HelpCircle size={16} /> Troubleshooting
          </div>
        </nav>

        <div className="sidebar-footer">
          <div className="sidebar-meta">
            <span>MVP v1.0.0</span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
              <span className="pulse-indicator" style={{ backgroundColor: '#ffffff' }} /> Active
            </span>
          </div>
        </div>
      </aside>

      {/* Main Workspace Frame */}
      <main className="main-content">
        
        {/* Render Tab Content */}
        {activeTab === 'home' && (
          <div className="anim-fade" style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
            
            {/* Header */}
            <div className="section-header">
              <h2 className="section-title">Developer Reference Hub</h2>
              <p className="section-desc">
                Welcome to the central command center for **Prompt Hub**—a free, open, community-driven repository for AI prompts. 
                Use the sidebar links to navigate setup timelines, test APIs, or audit release compliance metrics.
              </p>
            </div>

            {/* Top row: Launch Countdown & Tech stack */}
            <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '2rem' }}>
              
              {/* Target Launch Ticker */}
              <div className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '1rem', border: '1px solid var(--border-hover)' }}>
                <span className="badge badge-white" style={{ alignSelf: 'start' }}>Launch Clock</span>
                <h4 style={{ fontSize: '15px', fontWeight: '600' }}>Target MVP Launch Countdown (2-4 Weeks)</h4>
                
                <div style={{ display: 'flex', gap: '1.5rem', fontFamily: 'var(--font-mono)', textAlign: 'center', margin: '0.5rem 0' }}>
                  <div style={{ flex: 1, padding: '0.5rem', border: '1px solid var(--border-default)', borderRadius: 'var(--radius-sm)', backgroundColor: 'var(--bg-primary)' }}>
                    <span style={{ display: 'block', fontSize: '26px', fontWeight: '700' }}>{timeLeft.days}</span>
                    <span style={{ fontSize: '10px', color: 'var(--text-muted)' }}>DAYS</span>
                  </div>
                  <div style={{ flex: 1, padding: '0.5rem', border: '1px solid var(--border-default)', borderRadius: 'var(--radius-sm)', backgroundColor: 'var(--bg-primary)' }}>
                    <span style={{ display: 'block', fontSize: '26px', fontWeight: '700' }}>{timeLeft.hours}</span>
                    <span style={{ fontSize: '10px', color: 'var(--text-muted)' }}>HOURS</span>
                  </div>
                  <div style={{ flex: 1, padding: '0.5rem', border: '1px solid var(--border-default)', borderRadius: 'var(--radius-sm)', backgroundColor: 'var(--bg-primary)' }}>
                    <span style={{ display: 'block', fontSize: '26px', fontWeight: '700' }}>{timeLeft.minutes}</span>
                    <span style={{ fontSize: '10px', color: 'var(--text-muted)' }}>MINS</span>
                  </div>
                  <div style={{ flex: 1, padding: '0.5rem', border: '1px solid var(--border-default)', borderRadius: 'var(--radius-sm)', backgroundColor: 'var(--bg-primary)' }}>
                    <span style={{ display: 'block', fontSize: '26px', fontWeight: '700' }}>{timeLeft.seconds}</span>
                    <span style={{ fontSize: '10px', color: 'var(--text-muted)' }}>SECS</span>
                  </div>
                </div>
                <p style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>
                  Our target roadmap timelines aim for MVP release to beta users in exactly 3 weeks. Complete your security checklist before launching.
                </p>
              </div>

              {/* Architecture & Tech stack */}
              <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <span className="badge" style={{ alignSelf: 'start' }}>System Stack</span>
                <h4 style={{ fontSize: '15px', fontWeight: '600' }}>Enterprise Core Infrastructure</h4>
                
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', marginTop: '0.25rem' }}>
                  <div style={{ padding: '0.5rem 0.75rem', border: '1px solid var(--border-default)', borderRadius: 'var(--radius-sm)' }}>
                    <span style={{ fontSize: '11px', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>Frontend Framework</span>
                    <span style={{ display: 'block', fontWeight: '700', fontSize: '13px' }}>Next.js (React)</span>
                  </div>
                  <div style={{ padding: '0.5rem 0.75rem', border: '1px solid var(--border-default)', borderRadius: 'var(--radius-sm)' }}>
                    <span style={{ fontSize: '11px', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>Backend Runtime</span>
                    <span style={{ display: 'block', fontWeight: '700', fontSize: '13px' }}>Node.js (Express)</span>
                  </div>
                  <div style={{ padding: '0.5rem 0.75rem', border: '1px solid var(--border-default)', borderRadius: 'var(--radius-sm)' }}>
                    <span style={{ fontSize: '11px', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>Primary Relational DB</span>
                    <span style={{ display: 'block', fontWeight: '700', fontSize: '13px' }}>PostgreSQL (Prisma)</span>
                  </div>
                  <div style={{ padding: '0.5rem 0.75rem', border: '1px solid var(--border-default)', borderRadius: 'var(--radius-sm)' }}>
                    <span style={{ fontSize: '11px', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>Memory & Limiting</span>
                    <span style={{ display: 'block', fontWeight: '700', fontSize: '13px' }}>Redis Caching</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Interactive Loop Flow */}
            <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div>
                <h4 className="card-title">Core Community Lifecycle Loop</h4>
                <p className="card-desc">Click on any stage in the system loop below to discover its underlying architectural pipeline.</p>
              </div>

              {/* Pipeline Nodes */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '0.75rem', textAlign: 'center' }}>
                {Object.keys(CORE_LOOP_STAGES).map(stage => {
                  const isActive = activeLoopStage === stage;
                  return (
                    <button 
                      key={stage}
                      onClick={() => setActiveLoopStage(stage)}
                      style={{
                        padding: '0.75rem',
                        border: '1px solid',
                        borderColor: isActive ? 'var(--text-primary)' : 'var(--border-default)',
                        backgroundColor: isActive ? 'var(--bg-primary)' : 'var(--bg-secondary)',
                        borderRadius: 'var(--radius-sm)',
                        fontFamily: 'var(--font-mono)',
                        fontWeight: '700',
                        fontSize: '12px',
                        cursor: 'pointer',
                        transition: 'all var(--transition-fast)'
                      }}
                    >
                      {stage.toUpperCase()}
                    </button>
                  );
                })}
              </div>

              {/* Loop Stage Description Box */}
              <div style={{ 
                padding: '1rem', 
                border: '1px solid var(--border-default)', 
                borderRadius: 'var(--radius-sm)', 
                backgroundColor: 'var(--bg-primary)',
                fontSize: '13px',
                color: 'var(--text-secondary)'
              }}>
                <span style={{ fontWeight: '700', color: 'var(--text-primary)', display: 'block', marginBottom: '0.25rem', fontFamily: 'var(--font-mono)' }}>
                  STAGE: {activeLoopStage}
                </span>
                {CORE_LOOP_STAGES[activeLoopStage]}
              </div>
            </div>

            {/* Growth & KPI Metrics */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <span style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
                Onboarding KPIs & Performance Benchmarks
              </span>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.25rem' }}>
                {KEY_STATS_METRICS.map(metric => (
                  <div key={metric.label} className="card" style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', padding: '1.25rem' }}>
                    <span style={{ fontSize: '11px', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>{metric.label}</span>
                    <span style={{ fontSize: '14px', fontWeight: '700', color: 'var(--text-primary)' }}>{metric.target}</span>
                    <p style={{ fontSize: '11px', color: 'var(--text-secondary)', margin: 0 }}>{metric.desc}</p>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

        {activeTab === 'setup' && (
          <div>
            <div className="section-header">
              <h2 className="section-title">Local Development Setup</h2>
              <p className="section-desc">Reference timeline to stand up Prompt Hub API nodes and databases on your local hardware.</p>
            </div>
            <TimelineOnboarding onShowToast={showToast} />
          </div>
        )}

        {activeTab === 'envs' && (
          <div>
            <div className="section-header">
              <h2 className="section-title">Environment Configurations</h2>
              <p className="section-desc">Manage frontend Next.js endpoints and backend Prisma environment models seamlessly.</p>
            </div>
            <EnvGenerator onShowToast={showToast} />
          </div>
        )}

        {activeTab === 'database' && (
          <div>
            <div className="section-header">
              <h2 className="section-title">Database Structures</h2>
              <p className="section-desc">Review Prisma ORM entity connections and foreign link properties for SQL queries.</p>
            </div>
            <DbSchemaExplorer />
          </div>
        )}

        {activeTab === 'trending' && (
          <div>
            <div className="section-header">
              <h2 className="section-title">Algorithmic Calculations</h2>
              <p className="section-desc">Analyze score multipliers and watch recency decay weight shift community ranks in real-time.</p>
            </div>
            <TrendingPlayground />
          </div>
        )}

        {activeTab === 'api' && (
          <div>
            <div className="section-header">
              <h2 className="section-title">REST API Handshakes</h2>
              <p className="section-desc">Sandbox interface testing Express requests, standard formats, and defensive rate restrictions.</p>
            </div>
            <ApiSandbox onShowToast={showToast} />
          </div>
        )}

        {activeTab === 'security' && (
          <div>
            <div className="section-header">
              <h2 className="section-title">Compliance & Moderation</h2>
              <p className="section-desc">Complete product pre-launch security audits and test administrative content soft-delete tickets.</p>
            </div>
            <SecurityModeration onShowToast={showToast} />
          </div>
        )}

        {activeTab === 'categories' && (
          <div>
            <div className="section-header">
              <h2 className="section-title">Categories & Autocomplete Tags</h2>
              <p className="section-desc">Explore model classifications and autocomplete dropdown tags to speed metadata queries.</p>
            </div>
            <CategoriesTags onShowToast={showToast} />
          </div>
        )}

        {activeTab === 'errors' && (
          <div>
            <div className="section-header">
              <h2 className="section-title">Troubleshooting Reference</h2>
              <p className="section-desc">Immediate action scripts resolving Prisma connections, CORS blockages, and JWT token expirations.</p>
            </div>
            <TroubleshootingHub />
          </div>
        )}

      </main>

      {/* Clipboard Floating Toast Notification */}
      {toastMessage && (
        <div className="toast">
          <Check size={14} /> {toastMessage}
        </div>
      )}
    </div>
  );
}
