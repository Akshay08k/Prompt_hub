import React, { useState } from 'react';
import { Database, Link as LinkIcon, Compass } from 'lucide-react';
import { DATABASE_SCHEMA } from '../data/mockData';

export default function DbSchemaExplorer() {
  const [selectedTable, setSelectedTable] = useState('Prompt');
  const [hoveredRelation, setHoveredRelation] = useState(null);

  const tables = Object.keys(DATABASE_SCHEMA);

  return (
    <div className="card anim-slide-up" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div>
        <h3 className="card-title"><Database size={18} /> Database Schema Map</h3>
        <p className="card-desc">Interactive Entity-Relationship visualizer. Select or hover over tables to discover schema structures and foreign-key mappings.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '2rem' }}>
        {/* Left Side: Interactive Table Node Visuals */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem', alignContent: 'start' }}>
          {tables.map(tableName => {
            const tableData = DATABASE_SCHEMA[tableName];
            const isSelected = selectedTable === tableName;
            
            // Check if this table is target of a hovered relation or relates to it
            const isRelated = hoveredRelation && (hoveredRelation.target === tableName || hoveredRelation.source === tableName);

            return (
              <div 
                key={tableName}
                className="card"
                onClick={() => setSelectedTable(tableName)}
                onMouseEnter={() => setSelectedTable(tableName)}
                style={{
                  cursor: 'pointer',
                  borderColor: isSelected 
                    ? 'var(--text-primary)' 
                    : isRelated 
                      ? '#71717a' 
                      : 'var(--border-default)',
                  backgroundColor: isSelected ? 'var(--bg-primary)' : 'var(--bg-secondary)',
                  transition: 'all var(--transition-fast)',
                  padding: '1.25rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.75rem',
                  transform: isSelected ? 'scale(1.02)' : 'none'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ 
                    fontFamily: 'var(--font-mono)', 
                    fontWeight: '700', 
                    fontSize: '14px',
                    textDecoration: isSelected ? 'underline' : 'none'
                  }}>
                    {tableName}
                  </span>
                  <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>
                    {tableData.fields.length} Fields
                  </span>
                </div>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                  {tableData.fields.slice(0, 3).map(f => (
                    <div key={f.name} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', fontFamily: 'var(--font-mono)' }}>
                      <span style={{ color: f.key ? 'var(--text-primary)' : 'var(--text-secondary)' }}>
                        {f.name} {f.key && <span style={{ fontSize: '9px', opacity: 0.7 }}>[{f.key}]</span>}
                      </span>
                    </div>
                  ))}
                  {tableData.fields.length > 3 && (
                    <span style={{ fontSize: '10px', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
                      + {tableData.fields.length - 3} more fields
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Right Side: Selected Table Schema & Relation Inspector */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', borderLeft: '1px solid var(--border-default)', paddingLeft: '2rem' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
              <span className="badge badge-white">Table</span>
              <h4 style={{ fontSize: '18px', fontWeight: '700', fontFamily: 'var(--font-mono)' }}>{selectedTable}</h4>
            </div>
            <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
              {DATABASE_SCHEMA[selectedTable].description}
            </p>
          </div>

          {/* Fields Table */}
          <div>
            <span style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-muted)', display: 'block', marginBottom: '0.5rem', fontFamily: 'var(--font-mono)' }}>
              Schema Fields
            </span>
            <div style={{ border: '1px solid var(--border-default)', borderRadius: 'var(--radius-sm)', overflow: 'hidden' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '12px', fontFamily: 'var(--font-mono)' }}>
                <thead>
                  <tr style={{ backgroundColor: 'var(--bg-tertiary)', borderBottom: '1px solid var(--border-default)' }}>
                    <th style={{ padding: '0.5rem 0.75rem', color: 'var(--text-secondary)' }}>Field</th>
                    <th style={{ padding: '0.5rem 0.75rem', color: 'var(--text-secondary)' }}>Type</th>
                    <th style={{ padding: '0.5rem 0.75rem', color: 'var(--text-secondary)' }}>Key</th>
                  </tr>
                </thead>
                <tbody>
                  {DATABASE_SCHEMA[selectedTable].fields.map(f => (
                    <tr key={f.name} style={{ borderBottom: '1px solid var(--border-subtle)', backgroundColor: f.key ? 'var(--bg-primary)' : 'transparent' }}>
                      <td style={{ padding: '0.5rem 0.75rem', fontWeight: f.key ? '700' : '400' }}>{f.name}</td>
                      <td style={{ padding: '0.5rem 0.75rem', color: 'var(--text-secondary)' }}>{f.type}</td>
                      <td style={{ padding: '0.5rem 0.75rem', color: 'var(--text-muted)' }}>{f.key || '-'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Relationships */}
          <div>
            <span style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-muted)', display: 'block', marginBottom: '0.5rem', fontFamily: 'var(--font-mono)' }}>
              Entity Connections
            </span>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {DATABASE_SCHEMA[selectedTable].relations.map((r, i) => (
                <div 
                  key={i}
                  onMouseEnter={() => setHoveredRelation({ source: selectedTable, target: r.target })}
                  onMouseLeave={() => setHoveredRelation(null)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '0.65rem 0.85rem',
                    border: '1px solid var(--border-default)',
                    borderRadius: 'var(--radius-sm)',
                    backgroundColor: 'var(--bg-secondary)',
                    fontSize: '12px',
                    transition: 'all var(--transition-fast)'
                  }}
                  className="hover-relation-card"
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <LinkIcon size={13} color="var(--text-secondary)" />
                    <span style={{ fontWeight: '600', fontFamily: 'var(--font-mono)' }}>{r.target}</span>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '0.15rem' }}>
                    <span style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>{r.type}</span>
                    <span style={{ fontSize: '10px', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
                      Key: <code style={{ fontSize: '10px', padding: '1px 3px' }}>{r.key}</code>
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
