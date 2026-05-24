const VERSION_CATALOG = {
  react: ['18.3.1', '19.0.0', '19.2.0'],
  'react-dom': ['18.3.1', '19.0.0', '19.2.0'],
  express: ['4.21.2', '5.0.0', '5.1.0'],
  mongoose: ['7.8.7', '8.8.3', '8.12.1'],
  mongodb: ['6.8.0', '6.10.0', '6.13.0'],
  prisma: ['5.19.1', '5.22.0', '6.1.0'],
  '@prisma/client': ['5.19.1', '5.22.0', '6.1.0'],
  zod: ['3.23.8', '3.24.1', '4.0.0'],
  next: ['14.2.15', '15.0.4', '15.2.1'],
  fastapi: ['0.114.2', '0.115.0', '0.115.7'],
  uvicorn: ['0.30.6', '0.31.1', '0.32.0'],
  sqlalchemy: ['2.0.35', '2.0.36', '2.0.38']
};

const STACK_PACKAGES = {
  mern: ['react', 'react-dom', 'express', 'mongoose', 'mongodb', 'zod'],
  'next-node': ['next', 'react', 'react-dom', 'express', 'prisma', '@prisma/client', 'zod'],
  'fastapi-react': ['react', 'react-dom', 'fastapi', 'uvicorn', 'sqlalchemy']
};

const COMPATIBILITY_RULES = {
  mern: [
    {
      check: (versions) => versions.react?.startsWith('19.') && versions.express?.startsWith('5.'),
      message: 'MERN preset expects React 19.x with Express 5.x for latest-compatible baseline.'
    }
  ],
  'next-node': [
    {
      check: (versions) => versions.next?.startsWith('15.') && versions.prisma?.startsWith('6.'),
      message: 'Next.js stack expects Next 15.x and Prisma 6.x.'
    }
  ],
  'fastapi-react': [
    {
      check: (versions) => versions.fastapi?.startsWith('0.115') && versions.sqlalchemy?.startsWith('2.0.'),
      message: 'FastAPI stack expects FastAPI 0.115.x with SQLAlchemy 2.0.x.'
    }
  ]
};

const compareSemver = (a, b) => {
  const aParts = a.split('.').map(Number);
  const bParts = b.split('.').map(Number);

  for (let i = 0; i < Math.max(aParts.length, bParts.length); i += 1) {
    const x = aParts[i] ?? 0;
    const y = bParts[i] ?? 0;
    if (x !== y) return x - y;
  }
  return 0;
};

const pickLatest = (versions, preferredMajor) => {
  const candidatePool = preferredMajor
    ? versions.filter((v) => v.startsWith(`${preferredMajor}.`))
    : versions;

  const pool = candidatePool.length > 0 ? candidatePool : versions;
  return [...pool].sort(compareSemver).at(-1);
};

const resolvePreferredMajors = (stackId, config) => {
  if (stackId === 'mern') {
    return {
      react: 19,
      'react-dom': 19,
      express: 5,
      mongoose: config.database === 'mongodb' ? 8 : undefined
    };
  }

  if (stackId === 'next-node') {
    return {
      next: 15,
      react: 19,
      'react-dom': 19,
      prisma: ['postgres', 'mysql', 'sqlite'].includes(config.database) ? 6 : 5,
      '@prisma/client': ['postgres', 'mysql', 'sqlite'].includes(config.database) ? 6 : 5
    };
  }

  if (stackId === 'fastapi-react') {
    return {
      react: 19,
      'react-dom': 19,
      fastapi: 0,
      uvicorn: 0,
      sqlalchemy: 2
    };
  }

  return {};
};

const toScaffoldFiles = (stackId, config, versions) => {
  const manifest = {
    name: `${stackId}-starter`,
    generatedAt: new Date().toISOString(),
    stack: stackId,
    selections: config,
    dependencies: versions
  };

  return {
    'starter.config.json': JSON.stringify(manifest, null, 2),
    '.env.example': [
      'APP_NAME=prompt-hub-starter',
      `AUTH_STRATEGY=${config.auth}`,
      `DATABASE_PROVIDER=${config.database}`,
      `API_STYLE=${config.apiStyle}`
    ].join('\n')
  };
};

export const resolveStarterVersions = async ({ stackId, config }) => {
  const packages = STACK_PACKAGES[stackId] ?? [];
  const preferredMajors = resolvePreferredMajors(stackId, config);

  const resolvedVersions = packages.reduce((acc, pkg) => {
    const versions = VERSION_CATALOG[pkg] ?? ['1.0.0'];
    const preferredMajor = preferredMajors[pkg];
    acc[pkg] = pickLatest(versions, preferredMajor);
    return acc;
  }, {});

  const compatibilityIssues = (COMPATIBILITY_RULES[stackId] ?? [])
    .filter((rule) => !rule.check(resolvedVersions))
    .map((rule) => rule.message);

  return {
    resolvedVersions,
    compatibilityIssues,
    files: toScaffoldFiles(stackId, config, resolvedVersions)
  };
};
