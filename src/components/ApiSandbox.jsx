import React, { useState, useEffect } from 'react';
import { Network, Send, Key, ShieldAlert, Sparkles, RefreshCw } from 'lucide-react';

const ENDPOINTS_INFO = [
  {
    path: "POST /api/auth/login",
    desc: "Authenticates community members and returns JWT access tokens.",
    limit: "5 req/hour",
    limitThreshold: 3, // Lower for instant sandbox demo
    successTemplate: {
      success: true,
      data: {
        token: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
        user: { id: "u-98", email: "developer@example.com", name: "Dev Mode" }
      },
      message: "Authentication successful"
    },
    errorTemplate: {
      success: false,
      error: "AUTH_EXPIRED",
      message: "JWT token has expired or is invalid. Please log in again."
    }
  },
  {
    path: "POST /api/prompts",
    desc: "Submits a new AI prompt snippet to the database repository.",
    limit: "10 req/hour",
    limitThreshold: 5,
    successTemplate: {
      success: true,
      data: {
        id: "p-314",
        title: "RegEx Compiler Assistant",
        category: "Development",
        authorId: "u-98"
      },
      message: "Prompt uploaded successfully"
    },
    errorTemplate: {
      success: false,
      error: "VALIDATION_FAILED",
      message: "Zod input checks failed. Title length must be greater than 5 characters."
    }
  },
  {
    path: "POST /api/comments",
    desc: "Appends user feedback or reply under an existing prompt.",
    limit: "30 req/hour",
    limitThreshold: 6,
    successTemplate: {
      success: true,
      data: {
        id: "c-101",
        content: "Outstanding optimization tips, helped me save 400ms on index queries!",
        authorId: "u-98",
        promptId: "p-314"
      },
      message: "Comment saved successfully"
    },
    errorTemplate: {
      success: false,
      error: "PROMPT_NOT_FOUND",
      message: "Target prompt does not exist or has been soft-deleted by moderation."
    }
  },
  {
    path: "POST /api/likes",
    desc: "Likes or unlikes a community prompt to alter its score weights.",
    limit: "60 req/hour",
    limitThreshold: 8,
    successTemplate: {
      success: true,
      data: {
        liked: true,
        promptId: "p-314",
        totalLikesCount: 43
      },
      message: "Like engagement registered"
    },
    errorTemplate: {
      success: false,
      error: "ALREADY_LIKED",
      message: "User has already registered a like on this prompt resource."
    }
  }
];

export default function ApiSandbox({ onShowToast }) {
  const [activeFormatTab, setActiveFormatTab] = useState('success');
  const [selectedEndpoint, setSelectedEndpoint] = useState(ENDPOINTS_INFO[0]);
  const [reqCounter, setReqCounter] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [responseOutput, setResponseOutput] = useState(null);

  // Payload parameter inputs
  const [inputParam1, setInputParam1] = useState("developer@example.com");
  const [inputParam2, setInputParam2] = useState("super_secret_pwd_99");

  // Keep track of limits inside reqCounter state
  const getRemainingRequests = (path) => {
    const current = reqCounter[path] || 0;
    const max = selectedEndpoint.limitThreshold;
    return Math.max(0, max - current);
  };

  const handleSendSimulatedRequest = () => {
    setIsLoading(true);
    setResponseOutput(null);

    const path = selectedEndpoint.path;
    const current = reqCounter[path] || 0;
    const max = selectedEndpoint.limitThreshold;

    setTimeout(() => {
      setIsLoading(false);
      
      // Check for rate limit overflow
      if (current >= max) {
        setResponseOutput({
          success: false,
          error: "TOO_MANY_REQUESTS",
          message: `Rate limit exceeded. Route restricted to ${selectedEndpoint.limit}. Try again in 1 hour.`,
          rateLimitMetrics: {
            ipAddress: "127.0.0.1",
            requestsInWindow: current + 1,
            maxRequestsAllowed: max,
            windowResetSeconds: 3600
          }
        });
        onShowToast("⚠️ 429: Rate Limit Exceeded!");
      } else {
        // Return standard success payload
        setResponseOutput(selectedEndpoint.successTemplate);
        onShowToast("API request resolved successfully (200 OK)");
      }

      // Increment request counter
      setReqCounter(prev => ({
        ...prev,
        [path]: (prev[path] || 0) + 1
      }));
    }, 400);
  };

  const handleResetRateLimits = () => {
    setReqCounter({});
    setResponseOutput(null);
    onShowToast("Rate limit quotas cleared.");
  };

  // Adjust parameters when endpoint changes
  useEffect(() => {
    setResponseOutput(null);
    if (selectedEndpoint.path.includes("auth")) {
      setInputParam1("developer@example.com");
      setInputParam2("super_secret_pwd_99");
    } else if (selectedEndpoint.path.includes("prompts")) {
      setInputParam1("SQL Performance Optimizer");
      setInputParam2("Development");
    } else if (selectedEndpoint.path.includes("comments")) {
      setInputParam1("Incredible prompt layout!");
      setInputParam2("p-314");
    } else {
      setInputParam1("p-314");
      setInputParam2("true"); // Toggle like
    }
  }, [selectedEndpoint]);

  return (
    <div className="card anim-slide-up" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <h3 className="card-title"><Network size={18} /> API Explorer & Sandbox</h3>
          <p className="card-desc">Interact with the core Express backend API. Simulate authentic client requests and test our defensive rate-limiting thresholds.</p>
        </div>
        <button className="btn btn-secondary" onClick={handleResetRateLimits} style={{ fontSize: '11px', padding: '0.25rem 0.5rem' }}>
          <RefreshCw size={12} /> Clear Limit Quotas
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2.5rem' }}>
        
        {/* Left Side: Parameters, Endpoints and trigger */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          
          {/* Endpoint selector */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <label style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)' }}>
              1. Select API Endpoint
            </label>
            <select 
              className="input" 
              style={{ fontFamily: 'var(--font-mono)', cursor: 'pointer', backgroundColor: 'var(--bg-tertiary)', fontSize: '13px' }}
              value={selectedEndpoint.path}
              onChange={(e) => setSelectedEndpoint(ENDPOINTS_INFO.find(ep => ep.path === e.target.value))}
            >
              {ENDPOINTS_INFO.map(ep => (
                <option key={ep.path} value={ep.path}>{ep.path}</option>
              ))}
            </select>
            <p style={{ fontSize: '12px', color: 'var(--text-secondary)', marginTop: '0.15rem' }}>
              {selectedEndpoint.desc}
            </p>
          </div>

          {/* Rate limits indicators */}
          <div style={{ 
            padding: '0.75rem 1rem', 
            border: '1px solid var(--border-default)', 
            borderRadius: 'var(--radius-sm)', 
            backgroundColor: 'var(--bg-primary)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.15rem' }}>
              <span style={{ fontSize: '11px', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>Rate Limit Policy</span>
              <span style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-primary)' }}>{selectedEndpoint.limit}</span>
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '0.15rem' }}>
              <span style={{ fontSize: '11px', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>Sandbox Actions Left</span>
              <span style={{ 
                fontSize: '12px', 
                fontWeight: '700', 
                fontFamily: 'var(--font-mono)',
                color: getRemainingRequests(selectedEndpoint.path) === 0 ? 'var(--error-text)' : 'var(--text-primary)'
              }}>
                {getRemainingRequests(selectedEndpoint.path)} / {selectedEndpoint.limitThreshold} before Block
              </span>
            </div>
          </div>

          {/* Parameters Form */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <label style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)' }}>
              2. Simulated Request Body JSON
            </label>
            
            <div style={{ 
              border: '1px solid var(--border-default)', 
              borderRadius: 'var(--radius-sm)', 
              padding: '1rem', 
              backgroundColor: 'var(--bg-secondary)',
              fontFamily: 'var(--font-mono)',
              fontSize: '12px',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.5rem'
            }}>
              <span>{`{`}</span>
              
              {selectedEndpoint.path.includes("auth") && (
                <>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', paddingLeft: '1.5rem' }}>
                    <span style={{ color: 'var(--text-muted)' }}>"email":</span>
                    <input 
                      type="text" 
                      className="input" 
                      style={{ padding: '0.15rem 0.45rem', fontSize: '12px', fontFamily: 'var(--font-mono)', width: '220px' }} 
                      value={inputParam1} 
                      onChange={(e) => setInputParam1(e.target.value)}
                    />
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', paddingLeft: '1.5rem' }}>
                    <span style={{ color: 'var(--text-muted)' }}>"password":</span>
                    <input 
                      type="text" 
                      className="input" 
                      style={{ padding: '0.15rem 0.45rem', fontSize: '12px', fontFamily: 'var(--font-mono)', width: '220px' }} 
                      value={inputParam2} 
                      onChange={(e) => setInputParam2(e.target.value)}
                    />
                  </div>
                </>
              )}

              {selectedEndpoint.path.includes("prompts") && (
                <>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', paddingLeft: '1.5rem' }}>
                    <span style={{ color: 'var(--text-muted)' }}>"title":</span>
                    <input 
                      type="text" 
                      className="input" 
                      style={{ padding: '0.15rem 0.45rem', fontSize: '12px', fontFamily: 'var(--font-mono)', width: '220px' }} 
                      value={inputParam1} 
                      onChange={(e) => setInputParam1(e.target.value)}
                    />
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', paddingLeft: '1.5rem' }}>
                    <span style={{ color: 'var(--text-muted)' }}>"category":</span>
                    <input 
                      type="text" 
                      className="input" 
                      style={{ padding: '0.15rem 0.45rem', fontSize: '12px', fontFamily: 'var(--font-mono)', width: '220px' }} 
                      value={inputParam2} 
                      onChange={(e) => setInputParam2(e.target.value)}
                    />
                  </div>
                </>
              )}

              {selectedEndpoint.path.includes("comments") && (
                <>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', paddingLeft: '1.5rem' }}>
                    <span style={{ color: 'var(--text-muted)' }}>"content":</span>
                    <input 
                      type="text" 
                      className="input" 
                      style={{ padding: '0.15rem 0.45rem', fontSize: '12px', fontFamily: 'var(--font-mono)', width: '220px' }} 
                      value={inputParam1} 
                      onChange={(e) => setInputParam1(e.target.value)}
                    />
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', paddingLeft: '1.5rem' }}>
                    <span style={{ color: 'var(--text-muted)' }}>"promptId":</span>
                    <input 
                      type="text" 
                      className="input" 
                      style={{ padding: '0.15rem 0.45rem', fontSize: '12px', fontFamily: 'var(--font-mono)', width: '220px' }} 
                      value={inputParam2} 
                      onChange={(e) => setInputParam2(e.target.value)}
                    />
                  </div>
                </>
              )}

              {selectedEndpoint.path.includes("likes") && (
                <>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', paddingLeft: '1.5rem' }}>
                    <span style={{ color: 'var(--text-muted)' }}>"promptId":</span>
                    <input 
                      type="text" 
                      className="input" 
                      style={{ padding: '0.15rem 0.45rem', fontSize: '12px', fontFamily: 'var(--font-mono)', width: '220px' }} 
                      value={inputParam1} 
                      onChange={(e) => setInputParam1(e.target.value)}
                    />
                  </div>
                </>
              )}

              <span>{`}`}</span>
            </div>
          </div>

          <button 
            className="btn btn-primary" 
            onClick={handleSendSimulatedRequest}
            disabled={isLoading}
            style={{ width: '100%', marginTop: '0.5rem' }}
          >
            <Send size={15} />
            {isLoading ? "Executing Handshake..." : "Send Sandbox Request"}
          </button>
        </div>

        {/* Right Side: Raw Response Viewer */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', position: 'relative' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '12px', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
              Response Console
            </span>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <button 
                className={`btn btn-secondary ${activeFormatTab === 'success' ? 'active' : ''}`}
                style={{ padding: '0.2rem 0.45rem', fontSize: '11px' }}
                onClick={() => {
                  setActiveFormatTab('success');
                  setResponseOutput(selectedEndpoint.successTemplate);
                }}
              >
                Template: Success
              </button>
              <button 
                className={`btn btn-secondary ${activeFormatTab === 'error' ? 'active' : ''}`}
                style={{ padding: '0.2rem 0.45rem', fontSize: '11px' }}
                onClick={() => {
                  setActiveFormatTab('error');
                  setResponseOutput(selectedEndpoint.errorTemplate);
                }}
              >
                Template: Error
              </button>
            </div>
          </div>
          
          <pre style={{ 
            margin: 0, 
            height: '100%', 
            minHeight: '380px', 
            display: 'flex', 
            overflowY: 'auto',
            border: responseOutput && !responseOutput.success ? '1px solid var(--border-hover)' : '1px solid var(--border-default)'
          }}>
            <code style={{ 
              whiteSpace: 'pre', 
              color: responseOutput && !responseOutput.success ? '#f43f5e' : 'var(--text-primary)', 
              fontFamily: 'var(--font-mono)', 
              fontSize: '12px' 
            }}>
              {isLoading ? (
                <span className="pulse-indicator" style={{ display: 'inline-block', width: '8px', height: '8px' }} />
              ) : (
                JSON.stringify(responseOutput || selectedEndpoint.successTemplate, null, 2)
              )}
            </code>
          </pre>
        </div>
      </div>
    </div>
  );
}
