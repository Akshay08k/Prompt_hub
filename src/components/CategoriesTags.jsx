import React, { useState, useEffect } from 'react';
import { Tag, Hash, Grid, Plus, X } from 'lucide-react';
import { CATEGORIES, POPULAR_TAGS } from '../data/mockData';

export default function CategoriesTags({ onShowToast }) {
  const [tagInput, setTagInput] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [selectedTags, setSelectedTags] = useState(['nextjs', 'prisma']);

  // Handle autocomplete matching
  useEffect(() => {
    if (tagInput.trim() === '') {
      setSuggestions([]);
      return;
    }

    const query = tagInput.toLowerCase();
    const filtered = POPULAR_TAGS.filter(tag => 
      tag.toLowerCase().startsWith(query) && !selectedTags.includes(tag)
    );
    setSuggestions(filtered);
  }, [tagInput, selectedTags]);

  const handleSelectTag = (tag) => {
    setSelectedTags(prev => [...prev, tag]);
    setTagInput('');
    setSuggestions([]);
    onShowToast(`Tag #${tag} added to filter query.`);
  };

  const handleRemoveTag = (tag) => {
    setSelectedTags(prev => prev.filter(t => t !== tag));
    onShowToast(`Tag #${tag} removed.`);
  };

  const handleClearTags = () => {
    setSelectedTags([]);
    onShowToast("All selected tags cleared.");
  };

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '2.5rem' }} className="anim-slide-up">
      
      {/* Left side: Categories Catalog */}
      <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        <div>
          <h3 className="card-title"><Grid size={18} /> Category Reference Directory</h3>
          <p className="card-desc">Standardized categories configured in the Prompt schema. These categories must remain rigid to support automated model routing.</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '0.75rem', maxHeight: '420px', overflowY: 'auto', paddingRight: '0.25rem' }}>
          {CATEGORIES.map(cat => (
            <div 
              key={cat.id}
              style={{
                padding: '0.85rem 1rem',
                border: '1px solid var(--border-default)',
                borderRadius: 'var(--radius-sm)',
                backgroundColor: 'var(--bg-primary)',
                transition: 'all var(--transition-fast)'
              }}
              className="category-card"
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.25rem' }}>
                <h4 style={{ fontSize: '13px', fontWeight: '700', fontFamily: 'var(--font-mono)' }}>{cat.id}</h4>
                <span className="badge" style={{ fontSize: '9px', padding: '1px 4px' }}>Schema Key: {cat.id.toLowerCase()}</span>
              </div>
              <p style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>{cat.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Right side: Autocomplete Tags Simulator */}
      <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', alignSelf: 'start' }}>
        <div>
          <h3 className="card-title"><Tag size={18} /> Tags Auto-Suggest Simulator</h3>
          <p className="card-desc">Type keywords below to trigger matching autocomplete recommendations. Simulates client-side tagging components.</p>
        </div>

        {/* Input box */}
        <div style={{ position: 'relative' }}>
          <div style={{ display: 'flex', alignItems: 'center', position: 'relative' }}>
            <span style={{ position: 'absolute', left: '0.75rem', color: 'var(--text-muted)' }}>
              <Hash size={15} />
            </span>
            <input 
              type="text" 
              className="input" 
              placeholder="Type tag (e.g. py, pr, ne)..."
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
              style={{ paddingLeft: '2.25rem', fontFamily: 'var(--font-mono)', fontSize: '13px' }}
            />
            {tagInput && (
              <button 
                onClick={() => setTagInput('')}
                style={{ position: 'absolute', right: '0.75rem', cursor: 'pointer', color: 'var(--text-muted)' }}
              >
                <X size={14} />
              </button>
            )}
          </div>

          {/* Autocomplete Dropdown List */}
          {suggestions.length > 0 && (
            <div style={{
              position: 'absolute',
              top: '100%',
              left: 0,
              right: 0,
              backgroundColor: 'var(--bg-secondary)',
              border: '1px solid var(--border-focus)',
              borderRadius: 'var(--radius-sm)',
              zIndex: 200,
              boxShadow: 'var(--shadow-lg)',
              marginTop: '0.25rem',
              maxHeight: '180px',
              overflowY: 'auto'
            }}>
              {suggestions.map(tag => (
                <div 
                  key={tag}
                  onClick={() => handleSelectTag(tag)}
                  style={{
                    padding: '0.5rem 1rem',
                    cursor: 'pointer',
                    fontSize: '13px',
                    fontFamily: 'var(--font-mono)',
                    color: 'var(--text-secondary)',
                    borderBottom: '1px solid var(--border-subtle)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    transition: 'all var(--transition-fast)'
                  }}
                  className="dropdown-item"
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = 'var(--bg-tertiary)';
                    e.currentTarget.style.color = 'var(--text-primary)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = 'transparent';
                    e.currentTarget.style.color = 'var(--text-secondary)';
                  }}
                >
                  <span>#{tag}</span>
                  <Plus size={12} color="var(--text-muted)" />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Selected Tags list */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
              Active Sandbox Filters
            </span>
            {selectedTags.length > 0 && (
              <button 
                onClick={handleClearTags}
                style={{ fontSize: '10px', color: 'var(--text-muted)', textDecoration: 'underline', cursor: 'pointer' }}
              >
                Clear all
              </button>
            )}
          </div>

          <div style={{ 
            display: 'flex', 
            flexWrap: 'wrap', 
            gap: '0.5rem', 
            padding: '1rem',
            border: '1px solid var(--border-default)', 
            borderRadius: 'var(--radius-sm)',
            minHeight: '80px',
            alignContent: 'start',
            backgroundColor: 'var(--bg-primary)'
          }}>
            {selectedTags.length === 0 ? (
              <span style={{ fontSize: '12px', color: 'var(--text-muted)', fontStyle: 'italic', margin: 'auto' }}>
                No active tags. Type above to add.
              </span>
            ) : (
              selectedTags.map(tag => (
                <span 
                  key={tag} 
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.25rem',
                    padding: '0.25rem 0.5rem',
                    backgroundColor: 'var(--bg-tertiary)',
                    border: '1px solid var(--border-default)',
                    borderRadius: 'var(--radius-sm)',
                    fontSize: '11px',
                    fontFamily: 'var(--font-mono)',
                    color: 'var(--text-primary)'
                  }}
                >
                  #{tag}
                  <button 
                    onClick={() => handleRemoveTag(tag)}
                    style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', padding: 0 }}
                  >
                    <X size={10} color="var(--text-muted)" style={{ transition: 'color var(--transition-fast)' }} />
                  </button>
                </span>
              ))
            )}
          </div>
        </div>

        {/* Informative instructions */}
        <div style={{ padding: '0.75rem', border: '1px solid var(--border-default)', borderRadius: 'var(--radius-sm)', backgroundColor: 'var(--bg-primary)', fontSize: '11px', color: 'var(--text-secondary)' }}>
          <span style={{ fontWeight: '700', color: 'var(--text-primary)', display: 'block', marginBottom: '0.15rem' }}>Schema Constraint Notice:</span>
          Tags must be strictly lowercase and alphanumeric. Space-separated strings in forms will automatically be normalized and parsed before API upload.
        </div>
      </div>
    </div>
  );
}
