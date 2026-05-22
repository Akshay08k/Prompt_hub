import React, { useState, useEffect } from 'react';
import { Sliders, RefreshCw, Star, Share2, MessageSquare, Clock, TrendingUp } from 'lucide-react';
import { INITIAL_SIMULATED_PROMPTS } from '../data/mockData';

export default function TrendingPlayground() {
  // Algorithm configuration multipliers
  const [likeMult, setLikeMult] = useState(2);
  const [forkMult, setForkMult] = useState(3);
  const [commentMult, setCommentMult] = useState(1.5);

  // Active custom mock prompts
  const [prompts, setPrompts] = useState(INITIAL_SIMULATED_PROMPTS);

  // Stats for a custom test prompt
  const [customPrompt, setCustomPrompt] = useState({
    title: "⚡ Custom Sandbox Prompt",
    category: "Writing",
    author: "sandbox_dev",
    likes: 50,
    forks: 10,
    comments: 15,
    days: 3
  });

  // Calculate scores for all prompts
  const calculateTrendingWeight = (p) => {
    const score = (p.likes * likeMult) + (p.forks * forkMult) + (p.comments * commentMult);
    const recencyWeight = 1 / (p.days + 1);
    const finalWeight = score * recencyWeight;
    return {
      score: score.toFixed(1),
      recencyWeight: recencyWeight.toFixed(3),
      finalWeight: finalWeight.toFixed(2)
    };
  };

  // Keep track of calculated prompts sorted by final weight
  const [sortedPrompts, setSortedPrompts] = useState([]);

  useEffect(() => {
    // Merge custom prompt with standard prompts list
    const allPrompts = [...prompts.filter(pr => pr.id !== 'custom'), { ...customPrompt, id: 'custom' }];
    
    // Process and sort
    const calculated = allPrompts.map(p => {
      const metrics = calculateTrendingWeight(p);
      return {
        ...p,
        ...metrics,
        finalValue: parseFloat(metrics.finalWeight)
      };
    });

    // Sort descending by final weight
    calculated.sort((a, b) => b.finalValue - a.finalValue);
    setSortedPrompts(calculated);
  }, [likeMult, forkMult, commentMult, prompts, customPrompt]);

  const handleCustomChange = (field, val) => {
    setCustomPrompt(prev => ({ ...prev, [field]: parseInt(val) || 0 }));
  };

  const handleResetMultipliers = () => {
    setLikeMult(2);
    setForkMult(3);
    setCommentMult(1.5);
  };

  return (
    <div className="card anim-slide-up" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <h3 className="card-title"><TrendingUp size={18} /> Trending Algorithm Playground</h3>
          <p className="card-desc">Simulate and evaluate the ranking system in real-time. Tune multiplier constants or prompt metrics to watch ranks swap dynamically.</p>
        </div>
        <button className="btn btn-secondary" onClick={handleResetMultipliers} style={{ fontSize: '11px', padding: '0.25rem 0.5rem' }}>
          <RefreshCw size={12} /> Reset Constants
        </button>
      </div>

      {/* Main Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.1fr 1.3fr', gap: '2.5rem' }}>
        
        {/* Left column: Controls */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          
          {/* Section: Multipliers */}
          <div style={{ padding: '1rem', border: '1px solid var(--border-default)', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--bg-primary)' }}>
            <h4 style={{ fontSize: '13px', fontWeight: '600', marginBottom: '1rem', fontFamily: 'var(--font-mono)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Sliders size={14} /> Algorithm Multipliers
            </h4>
            
            <div className="slider-group">
              <div className="slider-label">
                <span>Likes Weight</span>
                <span>x{likeMult}</span>
              </div>
              <input 
                type="range" min="0" max="10" step="0.5" 
                className="slider" value={likeMult} 
                onChange={(e) => setLikeMult(parseFloat(e.target.value))}
              />
            </div>

            <div className="slider-group">
              <div className="slider-label">
                <span>Forks Weight</span>
                <span>x{forkMult}</span>
              </div>
              <input 
                type="range" min="0" max="10" step="0.5" 
                className="slider" value={forkMult} 
                onChange={(e) => setForkMult(parseFloat(e.target.value))}
              />
            </div>

            <div className="slider-group">
              <div className="slider-label">
                <span>Comments Weight</span>
                <span>x{commentMult}</span>
              </div>
              <input 
                type="range" min="0" max="10" step="0.5" 
                className="slider" value={commentMult} 
                onChange={(e) => setCommentMult(parseFloat(e.target.value))}
              />
            </div>
          </div>

          {/* Section: Custom Sandbox Prompt */}
          <div style={{ padding: '1rem', border: '1px solid var(--border-default)', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--bg-primary)' }}>
            <h4 style={{ fontSize: '13px', fontWeight: '600', marginBottom: '1rem', fontFamily: 'var(--font-mono)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span>⚡ Sandbox Prompt Stats</span>
            </h4>

            <div className="slider-group">
              <div className="slider-label">
                <span>Likes</span>
                <span>{customPrompt.likes}</span>
              </div>
              <input 
                type="range" min="0" max="200" 
                className="slider" value={customPrompt.likes} 
                onChange={(e) => handleCustomChange('likes', e.target.value)}
              />
            </div>

            <div className="slider-group">
              <div className="slider-label">
                <span>Forks</span>
                <span>{customPrompt.forks}</span>
              </div>
              <input 
                type="range" min="0" max="100" 
                className="slider" value={customPrompt.forks} 
                onChange={(e) => handleCustomChange('forks', e.target.value)}
              />
            </div>

            <div className="slider-group">
              <div className="slider-label">
                <span>Comments</span>
                <span>{customPrompt.comments}</span>
              </div>
              <input 
                type="range" min="0" max="100" 
                className="slider" value={customPrompt.comments} 
                onChange={(e) => handleCustomChange('comments', e.target.value)}
              />
            </div>

            <div className="slider-group">
              <div className="slider-label">
                <span>Days Since Created (Age)</span>
                <span>{customPrompt.days} days old</span>
              </div>
              <input 
                type="range" min="0" max="30" 
                className="slider" value={customPrompt.days} 
                onChange={(e) => handleCustomChange('days', e.target.value)}
              />
            </div>
          </div>
        </div>

        {/* Right column: Live Sorted Feed */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
              Live Ranking Feed
            </span>
            <div style={{ fontSize: '11px', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
              Formula: <code style={{ padding: '2px 4px', fontSize: '10px' }}>score * (1 / (days + 1))</code>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', maxHeight: '490px', overflowY: 'auto', paddingRight: '0.25rem' }}>
            {sortedPrompts.map((p, idx) => {
              const isCustom = p.id === 'custom';
              
              return (
                <div 
                  key={p.id}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '1rem',
                    padding: '0.85rem 1rem',
                    border: '1px solid',
                    borderColor: isCustom ? 'var(--text-primary)' : 'var(--border-default)',
                    borderRadius: 'var(--radius-sm)',
                    backgroundColor: isCustom ? 'var(--bg-primary)' : 'var(--bg-secondary)',
                    transition: 'all 200ms ease'
                  }}
                >
                  {/* Rank Badge */}
                  <div style={{
                    width: '24px',
                    height: '24px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontFamily: 'var(--font-mono)',
                    fontWeight: '700',
                    fontSize: '11px',
                    border: '1px solid var(--border-default)',
                    backgroundColor: 'var(--bg-tertiary)'
                  }}>
                    #{idx + 1}
                  </div>

                  {/* Title & Category */}
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <h5 style={{ 
                      fontSize: '13px', 
                      fontWeight: '600', 
                      whiteSpace: 'nowrap', 
                      overflow: 'hidden', 
                      textOverflow: 'ellipsis',
                      color: isCustom ? 'var(--text-primary)' : 'var(--text-primary)'
                    }}>
                      {p.title}
                    </h5>
                    <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.15rem', alignItems: 'center' }}>
                      <span className="badge" style={{ fontSize: '9px', padding: '1px 3px' }}>{p.category}</span>
                      <span style={{ fontSize: '10px', color: 'var(--text-muted)' }}>@{p.author}</span>
                    </div>
                  </div>

                  {/* Stats list */}
                  <div style={{ display: 'flex', gap: '0.75rem', fontSize: '11px', color: 'var(--text-secondary)' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.15rem' }}><Star size={11} /> {p.likes}</span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.15rem' }}><Share2 size={11} /> {p.forks}</span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.15rem' }}><MessageSquare size={11} /> {p.comments}</span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.15rem' }}><Clock size={11} /> {p.days}d</span>
                  </div>

                  {/* calculated weight */}
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', borderLeft: '1px solid var(--border-default)', paddingLeft: '0.75rem', minWidth: '70px' }}>
                    <span style={{ fontFamily: 'var(--font-mono)', fontWeight: '700', fontSize: '13px' }}>
                      {p.finalWeight}
                    </span>
                    <span style={{ fontSize: '9px', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
                      Score: {p.score}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
