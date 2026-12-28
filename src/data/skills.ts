export type SkillTier =
  | 'Core Focus'
  | 'Hands-On'
  | 'Familiar'
  | 'Currently Exploring';

export interface SkillEntry {
  name: string;
  tier: SkillTier;
  context?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  iconKey:
    | 'code'
    | 'server'
    | 'database'
    | 'shield'
    | 'sparkles'
    | 'cloud'
    | 'wrench'
    | 'layout';
  skills: SkillEntry[];
}

export const TIER_ORDER: SkillTier[] = [
  'Core Focus',
  'Hands-On',
  'Familiar',
  'Currently Exploring',
];

export const TIER_DESCRIPTIONS: Record<SkillTier, string> = {
  'Core Focus': 'Primary daily focus across backend projects and internships.',
  'Hands-On': 'Used directly inside real repository code and API workflows.',
  Familiar: 'Foundational knowledge from coursework, training, or supporting tasks.',
  'Currently Exploring':
    'Actively learning — encountered in project configs, not yet mastered.',
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Programming Languages',
    description: 'Primary backend language paired with database querying and academic fundamentals.',
    iconKey: 'code',
    skills: [
      { name: 'Python', tier: 'Core Focus', context: 'Primary backend language' },
      { name: 'SQL', tier: 'Hands-On', context: 'Schema design & queries' },
      { name: 'JavaScript', tier: 'Familiar', context: 'Frontend & React integration' },
      { name: 'Java', tier: 'Familiar', context: 'Academic OOP foundation' },
      { name: 'C', tier: 'Familiar', context: 'Academic programming foundation' },
      { name: 'C++', tier: 'Familiar', context: 'Academic OOP foundation' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend Frameworks',
    description: 'Designing structured web services, data models, serializers, and RESTful APIs.',
    iconKey: 'server',
    skills: [
      { name: 'Django', tier: 'Core Focus', context: 'HMS, MedAI, OMS' },
      { name: 'Django REST Framework', tier: 'Core Focus', context: 'Serializers, views & RBAC' },
      { name: 'REST API Development', tier: 'Core Focus', context: 'CRUD, filtering & versioning' },
      { name: 'FastAPI', tier: 'Hands-On', context: 'WAC AI Assistant' },
      { name: 'Django ORM', tier: 'Hands-On', context: 'Relations, atomic & locking' },
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    description: 'Relational and document storage modeled across healthcare, inventory, and RAG systems.',
    iconKey: 'database',
    skills: [
      { name: 'PostgreSQL', tier: 'Hands-On', context: 'Hospital AI Platform & HMS' },
      { name: 'MongoDB', tier: 'Hands-On', context: 'WAC AI Assistant (Atlas)' },
      { name: 'SQLite', tier: 'Hands-On', context: 'MedAI & Inventory OMS' },
      { name: 'MySQL', tier: 'Familiar', context: 'Relational SQL coursework' },
    ],
  },
  {
    id: 'auth',
    title: 'APIs & Authentication',
    description: 'Protecting endpoints with token-based login, permissions, and API documentation.',
    iconKey: 'shield',
    skills: [
      { name: 'JWT Authentication', tier: 'Hands-On', context: 'SimpleJWT rotation' },
      { name: 'Role-Based Access Control', tier: 'Hands-On', context: 'Multi-role permissions' },
      { name: 'Auth & Authorization', tier: 'Hands-On', context: 'Session, API key & JWT' },
      { name: 'OpenAPI / Swagger', tier: 'Familiar', context: 'drf-spectacular & FastAPI docs' },
    ],
  },
  {
    id: 'ai',
    title: 'AI & LLM Technologies',
    description: 'Grounding language models in real documents and structured extraction pipelines.',
    iconKey: 'sparkles',
    skills: [
      { name: 'LLM Integration', tier: 'Hands-On', context: 'Gemini & Groq APIs' },
      { name: 'RAG / Hybrid RAG', tier: 'Hands-On', context: 'RRF fusion & grounding' },
      { name: 'Embeddings', tier: 'Hands-On', context: 'Gemini & local BGE' },
      { name: 'Vector Search', tier: 'Hands-On', context: 'Atlas cosine index' },
      { name: 'Reranking', tier: 'Hands-On', context: 'Fusion & diversity filtering' },
      { name: 'NLP / spaCy NER', tier: 'Hands-On', context: 'Custom entity extraction' },
      { name: 'AI API Integration', tier: 'Hands-On', context: 'Whisper & Llama pipelines' },
      { name: 'LangChain', tier: 'Familiar', context: 'Retriever & tool wiring' },
    ],
  },
  {
    id: 'cloud',
    title: 'Cloud & DevOps',
    description: 'Foundational cloud exposure alongside backend infrastructure tools currently being learned.',
    iconKey: 'cloud',
    skills: [
      { name: 'AWS (EC2 & IAM)', tier: 'Familiar', context: 'ICT Academy internship' },
      { name: 'Linux', tier: 'Familiar', context: 'CLI & environment basics' },
      { name: 'Docker', tier: 'Currently Exploring', context: 'Learning container basics' },
      { name: 'Celery', tier: 'Currently Exploring', context: 'Learning async task queues' },
      { name: 'Redis', tier: 'Currently Exploring', context: 'Learning broker & caching' },
    ],
  },
  {
    id: 'tools',
    title: 'Developer Tools',
    description: 'Daily tooling for source control, API verification, debugging, and automated checks.',
    iconKey: 'wrench',
    skills: [
      { name: 'Git', tier: 'Hands-On', context: 'Branching & commit history' },
      { name: 'GitHub', tier: 'Hands-On', context: 'Repositories & documentation' },
      { name: 'Postman', tier: 'Hands-On', context: 'Endpoint & CRUD testing' },
      { name: 'pytest', tier: 'Familiar', context: 'RAG & analytics test suites' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend Fundamentals',
    description: 'Sufficient frontend fluency to connect, preview, and test backend APIs end to end.',
    iconKey: 'layout',
    skills: [
      { name: 'HTML', tier: 'Hands-On', context: 'Templates & semantic markup' },
      { name: 'CSS', tier: 'Hands-On', context: 'Layouts & Tailwind CSS' },
      { name: 'React.js', tier: 'Familiar', context: 'Consuming REST APIs' },
      { name: 'TypeScript', tier: 'Familiar', context: 'Typed API clients' },
    ],
  },
];

export const CORE_HIGHLIGHTS = [
  'Python',
  'Django',
  'Django REST Framework',
  'FastAPI',
  'PostgreSQL',
  'MongoDB',
  'SQLite',
  'JWT & RBAC',
  'Hybrid RAG',
  'spaCy NER',
  'Git & Postman',
  'AWS Basics',
];
