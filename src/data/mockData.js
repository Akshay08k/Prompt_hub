export const ONBOARDING_COMMANDS = [
  {
    step: 1,
    title: "Clone Repository",
    desc: "Clone the source code and enter the folder.",
    command: "git clone <repo>\ncd prompt-hub",
    language: "bash"
  },
  {
    step: 2,
    title: "Install Dependencies",
    desc: "Install frontend and backend libraries separately.",
    command: "# Install Backend Deps\ncd backend && npm install\n\n# Install Frontend Deps\ncd ../frontend && npm install",
    language: "bash"
  },
  {
    step: 3,
    title: "Start Docker Infrastructure",
    desc: "Run PostgreSQL and Redis containers in the background.",
    command: "docker-compose up -d",
    language: "bash"
  },
  {
    step: 4,
    title: "Database Migration",
    desc: "Deploy the database schema via Prisma migrations.",
    command: "cd backend\nnpx prisma migrate dev --name init",
    language: "bash"
  },
  {
    step: 5,
    title: "Seed Database",
    desc: "Load 50+ community reference prompts into local DB.",
    command: "npx prisma db seed",
    language: "bash"
  },
  {
    step: 6,
    title: "Run Backend Server",
    desc: "Start backend development hot-reloaded listener on port 3001.",
    command: "# Under /backend folder\nnpm run dev",
    language: "bash"
  },
  {
    step: 7,
    title: "Run Frontend Dev-Server",
    desc: "Start Next.js frontend dev server on port 3000.",
    command: "# Under /frontend folder\nnpm run dev",
    language: "bash"
  },
  {
    step: 8,
    title: "Open Browser",
    desc: "Explore your local deployment in the browser.",
    command: "start http://localhost:3000",
    language: "bash"
  }
];

export const DATABASE_SCHEMA = {
  User: {
    description: "Represents community members creating or interacting with prompts.",
    fields: [
      { name: "id", type: "String (UUID)", key: "PK" },
      { name: "email", type: "String", key: "Unique" },
      { name: "password", type: "String (Hashed)" },
      { name: "name", type: "String" },
      { name: "createdAt", type: "DateTime" }
    ],
    relations: [
      { target: "Prompt", type: "1 : N (has many prompts)", key: "authorId" },
      { target: "Like", type: "1 : N (has many likes)", key: "userId" },
      { target: "Comment", type: "1 : N (has many comments)", key: "authorId" }
    ]
  },
  Prompt: {
    description: "Core AI prompt templates uploaded or modified by users.",
    fields: [
      { name: "id", type: "String (UUID)", key: "PK" },
      { name: "title", type: "String" },
      { name: "content", type: "Text" },
      { name: "category", type: "Enum" },
      { name: "authorId", type: "String", key: "FK ➔ User" },
      { name: "forkedFromId", type: "String (Nullable)", key: "FK ➔ Prompt" },
      { name: "createdAt", type: "DateTime" }
    ],
    relations: [
      { target: "User", type: "N : 1 (belongs to Author)", key: "authorId" },
      { target: "Prompt", type: "1 : N (parent of forks)", key: "forkedFromId" },
      { target: "Like", type: "1 : N (liked by users)", key: "promptId" },
      { target: "Comment", type: "1 : N (commented on)", key: "promptId" }
    ]
  },
  Like: {
    description: "Join entity resolving prompt likes engagement.",
    fields: [
      { name: "id", type: "String (UUID)", key: "PK" },
      { name: "userId", type: "String", key: "FK ➔ User" },
      { name: "promptId", type: "String", key: "FK ➔ Prompt" },
      { name: "createdAt", type: "DateTime" }
    ],
    relations: [
      { target: "User", type: "N : 1", key: "userId" },
      { target: "Prompt", type: "N : 1", key: "promptId" }
    ]
  },
  Comment: {
    description: "Users conversations and feedback directly embedded on prompt cards.",
    fields: [
      { name: "id", type: "String (UUID)", key: "PK" },
      { name: "content", type: "Text" },
      { name: "authorId", type: "String", key: "FK ➔ User" },
      { name: "promptId", type: "String", key: "FK ➔ Prompt" },
      { name: "parentId", type: "String (Nullable)", key: "FK ➔ Comment" },
      { name: "createdAt", type: "DateTime" }
    ],
    relations: [
      { target: "User", type: "N : 1", key: "authorId" },
      { target: "Prompt", type: "N : 1", key: "promptId" },
      { target: "Comment", type: "1 : N (replies)", key: "parentId" }
    ]
  }
};

export const INITIAL_SIMULATED_PROMPTS = [
  {
    id: "1",
    title: "SQL Performance Query Optimizer",
    desc: "Analyzes explain plans and suggests index and join structures.",
    author: "dev_architect",
    category: "Development",
    likes: 42,
    forks: 18,
    comments: 11,
    days: 2,
    tags: ["sql", "performance", "database"]
  },
  {
    id: "2",
    title: "Cold Email Outreach Copywriter",
    desc: "Drafts hyper-personalized B2B cold emails based on prospect profiles.",
    author: "outreach_pro",
    category: "Marketing",
    likes: 85,
    forks: 24,
    comments: 32,
    days: 5,
    tags: ["marketing", "sales", "copywriting"]
  },
  {
    id: "3",
    title: "TypeScript API Route Template",
    desc: "Generates Zod-validated serverless handlers with robust error logging.",
    author: "ts_master",
    category: "Development",
    likes: 120,
    forks: 48,
    comments: 19,
    days: 8,
    tags: ["typescript", "nextjs", "backend"]
  },
  {
    id: "4",
    title: "Financial Statement Summary",
    desc: "Aggregates complex 10-K earnings reports into bullet summaries.",
    author: "analyst_quant",
    category: "Analysis",
    likes: 31,
    forks: 5,
    comments: 8,
    days: 1,
    tags: ["finance", "excel", "summary"]
  },
  {
    id: "5",
    title: "Agile Meeting Planner",
    desc: "Structures daily scrums, retrospectives, and backlog grooming sessions.",
    author: "scrum_leader",
    category: "Business",
    likes: 12,
    forks: 2,
    comments: 4,
    days: 0,
    tags: ["agile", "management", "productivity"]
  },
  {
    id: "6",
    title: "UX Design Review Persona Coach",
    desc: "Roleplays as a frustratingly strict user testing your interface mockup.",
    author: "design_guru",
    category: "Design",
    likes: 54,
    forks: 15,
    comments: 14,
    days: 12,
    tags: ["ux", "figma", "testing"]
  }
];

export const CATEGORIES = [
  { id: "Writing", desc: "Blog posts, emails, social, copywriting, creative stories." },
  { id: "Development", desc: "Code review, debugging, refactoring, API templates." },
  { id: "Marketing", desc: "Campaigns, market analysis, buyer personas, branding." },
  { id: "Analysis", desc: "Data insights, research, financial summaries, trend tracking." },
  { id: "Business", desc: "Strategic plans, standard processes, meeting agendas." },
  { id: "Design", desc: "UX reviews, creative inspiration, interface copy, prompt layouts." },
  { id: "Other", desc: "Niche scripts, game scenarios, personal productivity assistants." }
];

export const POPULAR_TAGS = [
  "python", "javascript", "typescript", "react", "nextjs",
  "productivity", "copywriting", "seo", "marketing", "sales",
  "beginner-friendly", "database", "sql", "prisma", "docker",
  "node", "openai", "claude", "gemini", "finetuning",
  "regex", "css", "html5", "automation", "scripts"
];

export const TROUBLESHOOTING_DATA = [
  {
    id: "db-conn",
    title: "Database connection failed",
    symptom: "Server logs output: 'Prisma Client could not connect to database at localhost:5432'.",
    cause: "PostgreSQL Docker container is either not running or the connection string in backend .env uses incorrect credentials.",
    solution: "1. Verify Docker is running: `docker ps`\n2. If container is missing, restart it: `docker-compose up -d`\n3. Double check local `.env` database URL variables match docker configurations:\n   `DATABASE_URL=\"postgresql://user:password@localhost:5432/prompt_hub\"`"
  },
  {
    id: "jwt-fail",
    title: "JWT invalid or expired",
    symptom: "Requests return 401 Unauthorized instantly even after the user logs in.",
    cause: "The JWT_SECRET environment variable is mismatched between different API scaling nodes, or is reset on server restarts (e.g. if fallback dynamic random secret is coded).",
    solution: "1. Lock your JWT_SECRET in server config rather than generating dynamically.\n2. Ensure the JWT token cookie or authorization header is properly stripped and read.\n3. Make sure logout logic clears local tokens: `localStorage.removeItem('token')` or `cookies.delete()`."
  },
  {
    id: "cors-error",
    title: "CORS error on API requests",
    symptom: "Browser console error: 'Access to fetch at localhost:3001 has been blocked by CORS policy'.",
    cause: "Express server is not configured to allow credentials/requests from the React frontend URL.",
    solution: "Verify cors middleware config in backend `server.js` matches frontend URL:\n```javascript\napp.use(cors({\n  origin: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000',\n  credentials: true\n}));\n```"
  },
  {
    id: "upload-error",
    title: "File upload failed",
    symptom: "Attempting to attach profile or prompt screenshots returns 500 Network Timeout.",
    cause: "Cloudinary/S3 keys are incorrect or the payload exceeds the body limit configured on the Express webserver (default 1MB).",
    solution: "1. Verify upload size constraints in client-side forms (<10MB).\n2. Expand raw parser limits in Express backend entrypoint:\n```javascript\napp.use(express.json({ limit: '10mb' }));\napp.use(express.urlencoded({ limit: '10mb', extended: true }));\n```"
  }
];

export const ENVIRONMENT_TEMPLATES = {
  frontend: `NEXT_PUBLIC_API_URL=http://localhost:3001\nNEXT_PUBLIC_GOOGLE_CLIENT_ID=your_google_client_id`,
  backend: `DATABASE_URL=postgresql://user:password@localhost:5432/prompt_hub\nREDIS_URL=redis://localhost:6379\nJWT_SECRET=your_super_secret_key_change_in_prod\nGOOGLE_CLIENT_ID=your_google_client_id\nGOOGLE_CLIENT_SECRET=your_google_client_secret\nRESEND_API_KEY=your_resend_key\nNODE_ENV=development\nPORT=3001`
};

export const SECURITY_CHECKLIST_INITIAL = [
  { id: "https", label: "HTTPS enabled on all production endpoints", checked: false, category: "Infrastructure" },
  { id: "cors", label: "CORS configured exclusively for production domain", checked: false, category: "Network" },
  { id: "ratelimit", label: "Rate limits active on critical endpoints (/api/auth, /api/prompts)", checked: false, category: "API" },
  { id: "zod", label: "Zod input schema validation active on all controllers", checked: false, category: "Validation" },
  { id: "hash", label: "Passwords hashed using bcrypt with min 10 rounds", checked: false, category: "Security" },
  { id: "jwt", label: "Strong JWT secret (32+ chars random) stored inside environment variables", checked: false, category: "Security" },
  { id: "sql_xss", label: "SQL injections (ORM Prisma) & XSS elements sanitizers active", checked: false, category: "Validation" },
  { id: "csrf", label: "CSRF tokens enabled on form requests", checked: false, category: "Network" },
  { id: "rotate", label: "System database credentials rotation policy configured", checked: false, category: "Infrastructure" },
  { id: "backup", label: "Automated Supabase daily backups verified and working", checked: false, category: "Database" }
];
