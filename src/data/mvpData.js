export const MVP_AUDIENCES = [
  'IT',
  'Creator',
  'Storywriter',
  'Speaker',
  'Listener',
  'General'
];

export const MVP_CATEGORIES = [
  'Development',
  'Business',
  'Storytelling',
  'Marketing',
  'Learning',
  'Productivity'
];

export const MVP_DIFFICULTIES = ['Beginner', 'Intermediate', 'Advanced'];

export const INITIAL_PROMPT_TEMPLATES = [
  {
    id: 'tpl-1',
    title: 'MERN Feature Blueprint Generator',
    audience: 'IT',
    category: 'Development',
    difficulty: 'Intermediate',
    useCase: 'Plan a full-stack module with API + UI + DB steps',
    tags: ['mern', 'architecture', 'planning'],
    content:
      'You are a senior MERN engineer. Build a step-by-step plan for module {module_name} with React pages, Express routes, Mongo schema, and tests. Constraints: {constraints}.',
    variableSchema: [
      { name: 'module_name', type: 'text', required: true, defaultValue: 'billing', validation: 'min:2' },
      { name: 'constraints', type: 'text', required: false, defaultValue: 'ship in 2 weeks', validation: 'max:120' }
    ],
    moderationStatus: 'approved',
    rating: 4.7,
    uses: 320,
    forks: 48,
    createdBy: 'core_team',
    createdAt: '2026-05-10T09:00:00.000Z'
  },
  {
    id: 'tpl-2',
    title: 'Content Idea Miner',
    audience: 'Creator',
    category: 'Business',
    difficulty: 'Beginner',
    useCase: 'Generate fresh content/business ideas for a niche',
    tags: ['ideas', 'content', 'growth'],
    content:
      'Act as an idea coach. For niche {niche}, produce 20 unique ideas for {target_audience} with hooks, format, and CTA.',
    variableSchema: [
      { name: 'niche', type: 'text', required: true, defaultValue: 'AI education', validation: 'min:2' },
      { name: 'target_audience', type: 'text', required: true, defaultValue: 'early-stage founders', validation: 'min:2' }
    ],
    moderationStatus: 'approved',
    rating: 4.5,
    uses: 510,
    forks: 62,
    createdBy: 'growth_writer',
    createdAt: '2026-05-16T09:00:00.000Z'
  }
];

export const STARTER_PRESETS = [
  {
    id: 'mern',
    name: 'MERN',
    language: 'JavaScript',
    framework: 'React + Express',
    defaults: {
      auth: 'jwt',
      database: 'mongodb',
      apiStyle: 'rest',
      stateManagement: 'redux-toolkit',
      testing: 'vitest',
      linting: 'eslint',
      deployment: 'vercel-render'
    }
  },
  {
    id: 'next-node',
    name: 'Next.js + Node API',
    language: 'TypeScript',
    framework: 'Next.js + Express',
    defaults: {
      auth: 'authjs',
      database: 'postgres',
      apiStyle: 'rest',
      stateManagement: 'zustand',
      testing: 'jest',
      linting: 'eslint',
      deployment: 'vercel-railway'
    }
  },
  {
    id: 'fastapi-react',
    name: 'FastAPI + React',
    language: 'Python + JavaScript',
    framework: 'FastAPI + React',
    defaults: {
      auth: 'oauth-google',
      database: 'postgres',
      apiStyle: 'rest',
      stateManagement: 'tanstack-query',
      testing: 'pytest',
      linting: 'ruff-eslint',
      deployment: 'render'
    }
  }
];

export const STARTER_OPTIONS = {
  auth: [
    { id: 'none', label: 'No Auth (Public MVP)' },
    { id: 'jwt', label: 'JWT (email/password)' },
    { id: 'authjs', label: 'Auth.js / NextAuth' },
    { id: 'oauth-google', label: 'Google OAuth' },
    { id: 'clerk', label: 'Clerk' }
  ],
  database: [
    { id: 'mongodb', label: 'MongoDB' },
    { id: 'postgres', label: 'PostgreSQL' },
    { id: 'mysql', label: 'MySQL' },
    { id: 'sqlite', label: 'SQLite' }
  ],
  apiStyle: [
    { id: 'rest', label: 'REST' },
    { id: 'graphql', label: 'GraphQL' },
    { id: 'trpc', label: 'tRPC' }
  ],
  stateManagement: [
    { id: 'none', label: 'None / local state' },
    { id: 'redux-toolkit', label: 'Redux Toolkit' },
    { id: 'zustand', label: 'Zustand' },
    { id: 'tanstack-query', label: 'TanStack Query' }
  ],
  testing: [
    { id: 'vitest', label: 'Vitest' },
    { id: 'jest', label: 'Jest' },
    { id: 'pytest', label: 'Pytest' },
    { id: 'none', label: 'No tests' }
  ],
  linting: [
    { id: 'eslint', label: 'ESLint' },
    { id: 'biome', label: 'Biome' },
    { id: 'ruff-eslint', label: 'Ruff + ESLint' }
  ],
  deployment: [
    { id: 'vercel-render', label: 'Vercel (frontend) + Render (backend)' },
    { id: 'vercel-railway', label: 'Vercel + Railway' },
    { id: 'render', label: 'Render fullstack' },
    { id: 'docker', label: 'Docker / self-hosted' }
  ]
};
