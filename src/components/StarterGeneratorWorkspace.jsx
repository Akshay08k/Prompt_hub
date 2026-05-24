import { useMemo, useState } from 'react';
import { Download, RefreshCw } from 'lucide-react';
import { STARTER_OPTIONS, STARTER_PRESETS } from '../data/mvpData';
import { resolveStarterVersions } from '../services/versionResolver';

const optionKeys = ['auth', 'database', 'apiStyle', 'stateManagement', 'testing', 'linting', 'deployment'];

const toDefaultConfig = (presetId) => {
  const preset = STARTER_PRESETS.find((p) => p.id === presetId) ?? STARTER_PRESETS[0];
  return { ...preset.defaults };
};

export default function StarterGeneratorWorkspace({ onShowToast }) {
  const [selectedPresetId, setSelectedPresetId] = useState(STARTER_PRESETS[0].id);
  const [config, setConfig] = useState(toDefaultConfig(STARTER_PRESETS[0].id));
  const [resolved, setResolved] = useState({ resolvedVersions: {}, compatibilityIssues: [], files: {} });
  const [isResolving, setIsResolving] = useState(false);

  const selectedPreset = useMemo(
    () => STARTER_PRESETS.find((preset) => preset.id === selectedPresetId) ?? STARTER_PRESETS[0],
    [selectedPresetId]
  );

  const handlePresetChange = (presetId) => {
    setSelectedPresetId(presetId);
    setConfig(toDefaultConfig(presetId));
    setResolved({ resolvedVersions: {}, compatibilityIssues: [], files: {} });
  };

  const handleOptionChange = (key, value) => {
    setConfig((prev) => ({ ...prev, [key]: value }));
  };

  const handleResolve = async () => {
    setIsResolving(true);
    const result = await resolveStarterVersions({ stackId: selectedPresetId, config });
    setResolved(result);
    setIsResolving(false);

    if (result.compatibilityIssues.length === 0) {
      onShowToast('Latest compatible versions resolved.');
    } else {
      onShowToast('Version guardrails detected compatibility warnings.');
    }
  };

  const handleExportConfig = async () => {
    const exportPayload = {
      preset: selectedPreset,
      config,
      resolvedVersions: resolved.resolvedVersions,
      files: resolved.files
    };

    await navigator.clipboard.writeText(JSON.stringify(exportPayload, null, 2));
    onShowToast('Starter config copied. Paste it into your generator backend.');
  };

  const generatedTree = useMemo(() => {
    const hasAuth = config.auth !== 'none';
    return [
      'apps/',
      '  web/',
      `    package.json (${selectedPreset.framework})`,
      '    src/',
      '      pages/',
      '      components/',
      '  api/',
      `    package.json (${config.apiStyle.toUpperCase()})`,
      '    src/',
      hasAuth ? `      auth/${config.auth}.ts` : '      auth/disabled.ts',
      `      db/${config.database}.ts`,
      'packages/',
      `  config/${config.linting}.json`,
      `  testing/${config.testing}.config`
    ].join('\n');
  }, [config, selectedPreset.framework]);

  return (
    <div className="anim-fade" style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: '1.5rem' }}>
      <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <h3 className="card-title">Project Starter Generator</h3>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <label style={{ fontSize: 12, color: 'var(--text-muted)' }}>Preset Stack</label>
          <select className="input" value={selectedPresetId} onChange={(e) => handlePresetChange(e.target.value)}>
            {STARTER_PRESETS.map((preset) => (
              <option key={preset.id} value={preset.id}>
                {preset.name} ({preset.language})
              </option>
            ))}
          </select>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.6rem' }}>
          {optionKeys.map((key) => (
            <div key={key} style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
              <label style={{ fontSize: 11, color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>{key}</label>
              <select
                className="input"
                value={config[key]}
                onChange={(e) => handleOptionChange(key, e.target.value)}
              >
                {(STARTER_OPTIONS[key] ?? []).map((option) => (
                  <option key={option.id} value={option.id}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          <button className="btn btn-primary" onClick={handleResolve} disabled={isResolving}>
            <RefreshCw size={14} /> {isResolving ? 'Resolving...' : 'Resolve Latest Compatible'}
          </button>
          <button className="btn btn-secondary" onClick={handleExportConfig}>
            <Download size={14} /> Export Config
          </button>
        </div>
      </div>

      <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <h4 className="card-title">Generation Pipeline Output</h4>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
          <span className="badge">1) User selections validated</span>
          <span className="badge">2) Versions resolved with compatibility guardrails</span>
          <span className="badge">3) Starter file set assembled for download/repo init</span>
        </div>

        <div style={{ border: '1px solid var(--border-default)', borderRadius: 'var(--radius-sm)', padding: '0.75rem', background: 'var(--bg-primary)' }}>
          <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 8, fontFamily: 'var(--font-mono)' }}>
            Latest Compatible Dependencies
          </div>
          <pre style={{ margin: 0 }}><code>{JSON.stringify(resolved.resolvedVersions, null, 2)}</code></pre>
        </div>

        {resolved.compatibilityIssues.length > 0 && (
          <div style={{ border: '1px solid var(--error-border)', borderRadius: 'var(--radius-sm)', padding: '0.75rem' }}>
            <div style={{ fontSize: 12, color: 'var(--error-text)', fontWeight: 600 }}>Compatibility Warnings</div>
            <ul style={{ marginTop: 6, paddingLeft: 18 }}>
              {resolved.compatibilityIssues.map((issue) => (
                <li key={issue} style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{issue}</li>
              ))}
            </ul>
          </div>
        )}

        <div style={{ border: '1px solid var(--border-default)', borderRadius: 'var(--radius-sm)', padding: '0.75rem', background: 'var(--bg-primary)' }}>
          <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 8, fontFamily: 'var(--font-mono)' }}>
            Generated Scaffold Preview
          </div>
          <pre style={{ margin: 0 }}><code>{generatedTree}</code></pre>
        </div>
      </div>
    </div>
  );
}
