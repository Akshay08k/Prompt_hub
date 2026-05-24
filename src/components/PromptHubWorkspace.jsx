import { useMemo, useState } from 'react';
import { Copy, Plus, Save, Trash2, Search, Star, GitFork } from 'lucide-react';
import {
  INITIAL_PROMPT_TEMPLATES,
  MVP_AUDIENCES,
  MVP_CATEGORIES,
  MVP_DIFFICULTIES
} from '../data/mvpData';

const createTemplateFromForm = (form, existing) => {
  const placeholders = [
    ...new Set((form.content.match(/\{([a-zA-Z0-9_]+)\}/g) ?? []).map((placeholderMatch) => placeholderMatch.slice(1, -1)))
  ];

  const previousSchemaByName = Object.fromEntries((existing?.variableSchema ?? []).map((v) => [v.name, v]));

  const variableSchema = placeholders.map((name) => {
    const prev = previousSchemaByName[name];
    return {
      name,
      type: prev?.type ?? 'text',
      required: prev?.required ?? true,
      defaultValue: prev?.defaultValue ?? '',
      validation: prev?.validation ?? ''
    };
  });

  return {
    id: existing?.id ?? `tpl-${Date.now()}`,
    title: form.title.trim(),
    audience: form.audience,
    category: form.category,
    difficulty: form.difficulty,
    useCase: form.useCase.trim(),
    tags: form.tags
      .split(',')
      .map((t) => t.trim().toLowerCase())
      .filter(Boolean),
    content: form.content,
    variableSchema,
    moderationStatus: existing?.moderationStatus ?? 'pending',
    rating: existing?.rating ?? 0,
    uses: existing?.uses ?? 0,
    forks: existing?.forks ?? 0,
    createdBy: existing?.createdBy ?? 'community_user',
    createdAt: existing?.createdAt ?? new Date().toISOString()
  };
};

const renderPromptWithValues = (content, values) =>
  content.replace(/\{([a-zA-Z0-9_]+)\}/g, (_, key) => values[key] || `{${key}}`);

export default function PromptHubWorkspace({ onShowToast }) {
  const [templates, setTemplates] = useState(INITIAL_PROMPT_TEMPLATES);
  const [selectedId, setSelectedId] = useState(INITIAL_PROMPT_TEMPLATES[0]?.id ?? null);

  const [query, setQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [sortBy, setSortBy] = useState('trending');

  const selectedTemplate = templates.find((tpl) => tpl.id === selectedId) ?? null;

  const [formState, setFormState] = useState(() => ({
    title: selectedTemplate?.title ?? '',
    audience: selectedTemplate?.audience ?? MVP_AUDIENCES[0],
    category: selectedTemplate?.category ?? MVP_CATEGORIES[0],
    difficulty: selectedTemplate?.difficulty ?? MVP_DIFFICULTIES[0],
    useCase: selectedTemplate?.useCase ?? '',
    tags: selectedTemplate?.tags?.join(', ') ?? '',
    content: selectedTemplate?.content ?? ''
  }));

  const [variableValues, setVariableValues] = useState(() =>
    Object.fromEntries((selectedTemplate?.variableSchema ?? []).map((v) => [v.name, v.defaultValue || '']))
  );

  const filteredTemplates = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = templates.filter((tpl) => {
      const searchable = [tpl.title, tpl.useCase, tpl.content, tpl.tags.join(' ')].join(' ').toLowerCase();
      const matchesQuery = q ? searchable.includes(q) : true;
      const matchesCategory = categoryFilter === 'all' ? true : tpl.category === categoryFilter;
      return matchesQuery && matchesCategory;
    });

    if (sortBy === 'latest') {
      return [...list].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    }

    if (sortBy === 'rating') {
      return [...list].sort((a, b) => b.rating - a.rating);
    }

    return [...list].sort((a, b) => (b.rating * 20 + b.uses + b.forks * 2) - (a.rating * 20 + a.uses + a.forks * 2));
  }, [templates, query, categoryFilter, sortBy]);

  const renderedPrompt = useMemo(() => {
    if (!selectedTemplate) return '';
    return renderPromptWithValues(selectedTemplate.content, variableValues);
  }, [selectedTemplate, variableValues]);

  const selectTemplate = (template) => {
    setSelectedId(template.id);
    setFormState({
      title: template.title,
      audience: template.audience,
      category: template.category,
      difficulty: template.difficulty,
      useCase: template.useCase,
      tags: template.tags.join(', '),
      content: template.content
    });
    setVariableValues(
      Object.fromEntries((template.variableSchema ?? []).map((v) => [v.name, v.defaultValue || '']))
    );
  };

  const handleCreate = () => {
    const newTemplate = createTemplateFromForm(
      {
        title: 'New Prompt Template',
        audience: MVP_AUDIENCES[0],
        category: MVP_CATEGORIES[0],
        difficulty: MVP_DIFFICULTIES[0],
        useCase: 'Describe intended result',
        tags: 'new',
        content: 'You are an expert for {topic}. Generate output for {goal}.'
      },
      null
    );

    setTemplates((prev) => [newTemplate, ...prev]);
    selectTemplate(newTemplate);
    onShowToast('New template created.');
  };

  const handleSave = () => {
    if (!selectedTemplate) return;
    if (!formState.title.trim() || !formState.content.trim()) {
      onShowToast('Title and content are required.');
      return;
    }

    const updated = createTemplateFromForm(formState, selectedTemplate);
    setTemplates((prev) => prev.map((tpl) => (tpl.id === selectedTemplate.id ? updated : tpl)));

    setVariableValues(
      Object.fromEntries((updated.variableSchema ?? []).map((v) => [v.name, variableValues[v.name] ?? v.defaultValue ?? '']))
    );

    onShowToast('Template saved.');
  };

  const handleDelete = () => {
    if (!selectedTemplate) return;
    const next = templates.filter((tpl) => tpl.id !== selectedTemplate.id);
    setTemplates(next);

    if (next.length > 0) {
      selectTemplate(next[0]);
    } else {
      setSelectedId(null);
      setFormState({ title: '', audience: MVP_AUDIENCES[0], category: MVP_CATEGORIES[0], difficulty: MVP_DIFFICULTIES[0], useCase: '', tags: '', content: '' });
      setVariableValues({});
    }

    onShowToast('Template deleted.');
  };

  const handleModeration = (status) => {
    if (!selectedTemplate) return;
    setTemplates((prev) =>
      prev.map((tpl) => (tpl.id === selectedTemplate.id ? { ...tpl, moderationStatus: status } : tpl))
    );
    onShowToast(`Template marked as ${status}.`);
  };

  const handleFork = () => {
    if (!selectedTemplate) return;
    const forked = {
      ...selectedTemplate,
      id: `tpl-${Date.now()}`,
      title: `${selectedTemplate.title} (Fork)`,
      createdBy: 'community_user',
      createdAt: new Date().toISOString(),
      moderationStatus: 'pending',
      rating: 0,
      uses: 0,
      forks: 0
    };

    setTemplates((prev) =>
      prev.map((tpl) => (tpl.id === selectedTemplate.id ? { ...tpl, forks: tpl.forks + 1 } : tpl)).concat(forked)
    );
    setSelectedId(forked.id);
    selectTemplate(forked);
    onShowToast('Prompt forked for community iteration.');
  };

  const handleUpvote = () => {
    if (!selectedTemplate) return;
    setTemplates((prev) =>
      prev.map((tpl) =>
        tpl.id === selectedTemplate.id
          ? {
              ...tpl,
              uses: tpl.uses + 1,
              rating: Math.min(5, Number((tpl.rating + 0.1).toFixed(2)))
            }
          : tpl
      )
    );
    onShowToast('Usage signal recorded for trending score.');
  };

  const handleCopyRendered = async () => {
    if (!renderedPrompt) return;
    await navigator.clipboard.writeText(renderedPrompt);
    onShowToast('Rendered prompt copied.');
  };

  return (
    <div className="anim-fade" style={{ display: 'grid', gridTemplateColumns: '1fr 1.3fr', gap: '1.5rem' }}>
      <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <div style={{ position: 'relative', flex: 1 }}>
            <Search size={14} style={{ position: 'absolute', left: 8, top: 10, color: 'var(--text-muted)' }} />
            <input
              className="input"
              style={{ paddingLeft: 28 }}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search prompts"
            />
          </div>
          <button className="btn btn-secondary" onClick={handleCreate}><Plus size={14} />New</button>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
          <select className="input" value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)}>
            <option value="all">All Categories</option>
            {MVP_CATEGORIES.map((cat) => <option key={cat} value={cat}>{cat}</option>)}
          </select>
          <select className="input" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
            <option value="trending">Trending</option>
            <option value="rating">Top Rated</option>
            <option value="latest">Latest</option>
          </select>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', maxHeight: 560, overflowY: 'auto' }}>
          {filteredTemplates.map((tpl) => (
            <button
              key={tpl.id}
              className="btn btn-secondary"
              onClick={() => selectTemplate(tpl)}
              style={{
                textAlign: 'left',
                justifyContent: 'space-between',
                borderColor: selectedId === tpl.id ? 'var(--border-focus)' : 'var(--border-default)',
                backgroundColor: selectedId === tpl.id ? 'var(--bg-primary)' : 'var(--bg-secondary)'
              }}
            >
              <div style={{ display: 'flex', flexDirection: 'column', gap: 2, minWidth: 0 }}>
                <span style={{ fontWeight: 600, fontSize: 12, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{tpl.title}</span>
                <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>{tpl.category} • {tpl.audience}</span>
              </div>
              <span className="badge">{tpl.moderationStatus}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {selectedTemplate ? (
          <>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.6rem' }}>
              <input className="input" value={formState.title} onChange={(e) => setFormState((p) => ({ ...p, title: e.target.value }))} placeholder="Template title" />
              <input className="input" value={formState.useCase} onChange={(e) => setFormState((p) => ({ ...p, useCase: e.target.value }))} placeholder="Use case" />
              <select className="input" value={formState.audience} onChange={(e) => setFormState((p) => ({ ...p, audience: e.target.value }))}>
                {MVP_AUDIENCES.map((x) => <option key={x} value={x}>{x}</option>)}
              </select>
              <select className="input" value={formState.category} onChange={(e) => setFormState((p) => ({ ...p, category: e.target.value }))}>
                {MVP_CATEGORIES.map((x) => <option key={x} value={x}>{x}</option>)}
              </select>
              <select className="input" value={formState.difficulty} onChange={(e) => setFormState((p) => ({ ...p, difficulty: e.target.value }))}>
                {MVP_DIFFICULTIES.map((x) => <option key={x} value={x}>{x}</option>)}
              </select>
              <input className="input" value={formState.tags} onChange={(e) => setFormState((p) => ({ ...p, tags: e.target.value }))} placeholder="comma separated tags" />
            </div>

            <textarea
              className="input"
              rows={6}
              value={formState.content}
              onChange={(e) => setFormState((p) => ({ ...p, content: e.target.value }))}
              placeholder="Prompt template with placeholders like {module_name}"
            />

            <div style={{ border: '1px solid var(--border-default)', borderRadius: 'var(--radius-sm)', padding: '0.75rem', background: 'var(--bg-primary)' }}>
              <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 8, fontFamily: 'var(--font-mono)' }}>
                Placeholder Editor ({selectedTemplate.variableSchema.length} variables)
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
                {selectedTemplate.variableSchema.map((v) => (
                  <input
                    key={v.name}
                    className="input"
                    value={variableValues[v.name] ?? ''}
                    onChange={(e) => setVariableValues((p) => ({ ...p, [v.name]: e.target.value }))}
                    placeholder={`{${v.name}}${v.required ? ' *' : ''}`}
                  />
                ))}
              </div>
            </div>

            <pre style={{ margin: 0, minHeight: 130 }}><code>{renderedPrompt}</code></pre>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              <button className="btn btn-primary" onClick={handleSave}><Save size={14} />Save</button>
              <button className="btn btn-secondary" onClick={handleCopyRendered}><Copy size={14} />Copy Full Prompt</button>
              <button className="btn btn-secondary" onClick={handleFork}><GitFork size={14} />Fork</button>
              <button className="btn btn-secondary" onClick={handleUpvote}><Star size={14} />Rate + Signal</button>
              <button className="btn btn-secondary" onClick={() => handleModeration('approved')}>Approve</button>
              <button className="btn btn-secondary" onClick={() => handleModeration('rejected')}>Reject</button>
              <button className="btn btn-secondary" onClick={handleDelete}><Trash2 size={14} />Delete</button>
            </div>

            <div style={{ display: 'flex', gap: '0.75rem', fontSize: 12, color: 'var(--text-secondary)' }}>
              <span>Rating: {selectedTemplate.rating.toFixed(1)}</span>
              <span>Uses: {selectedTemplate.uses}</span>
              <span>Forks: {selectedTemplate.forks}</span>
              <span>Status: {selectedTemplate.moderationStatus}</span>
            </div>
          </>
        ) : (
          <p>No template selected.</p>
        )}
      </div>
    </div>
  );
}
