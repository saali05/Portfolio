export type ProjectCategory =
  | 'All'
  | 'Healthcare Systems'
  | 'AI & RAG'
  | 'Backend & APIs'
  | 'NLP / ML';

export interface ProjectScreenshot {
  src: string;
  alt: string;
  caption: string;
}

export interface ArchitectureNode {
  label: string;
  sublabel: string;
  tone?: 'cyan' | 'magenta' | 'neutral';
}

export interface ProjectItem {
  id: string;
  slug: string;
  index: string;
  title: string;
  shortTitle: string;
  tagline: string;
  category: Exclude<ProjectCategory, 'All'>;
  tier: 'Flagship' | 'Core';
  featured: boolean;
  repoUrl: string;
  summary: string;
  problem: string;
  architectureOverview: string;
  architectureFlow: ArchitectureNode[];
  keyFeatures: string[];
  databaseDetails: string;
  apiDetails: string;
  authDetails: string;
  techStack: string[];
  contributionNote: string;
  contextBadge: string;
  statusNote: string;
  visualType: 'screenshot' | 'medai-pipeline' | 'oms-flow' | 'ner-extractor';
  coverImage?: string;
  screenshots: ProjectScreenshot[];
  relatedSlug?: string;
  relatedLabel?: string;
  highlights: { label: string; value: string }[];
}

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All',
  'AI & RAG',
  'Healthcare Systems',
  'Backend & APIs',
  'NLP / ML',
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'wac-ai-assistant',
    slug: 'wac-ai-assistant',
    index: '01',
    title: 'WAC AI Assistant',
    shortTitle: 'WAC AI Assistant',
    tagline:
      'Grounded enterprise conversational AI with website crawling, Hybrid RAG, voice interaction, and token-cost analytics.',
    category: 'AI & RAG',
    tier: 'Flagship',
    featured: true,
    repoUrl:
      'https://github.com/saali05/WAC-AI-Assistant-A-Grounded-Enterprise-AI-Assistant-with-Website-Crawling-Hybrid-RAG-Conversatio',
    summary:
      'A modular conversational AI platform built with FastAPI, MongoDB Atlas, LangChain, React 19, and TypeScript that answers domain-specific company questions strictly from crawled knowledge — by text or real-time voice.',
    problem:
      'General-purpose LLM chat widgets frequently hallucinate or drift outside company scope when asked business questions. This system enforces relevance gating, hybrid retrieval, evidence checks, and grounded citations before responding.',
    architectureOverview:
      'Layered FastAPI backend separating API routers (/chat, /voice, /rag, /conversations), core services (ChatService, AIService, RAGService, UsageService), repositories, decoupled generation providers (Gemini 2.5 Flash & Groq Llama 3.3 70B), and embedding providers (Gemini or local BGE).',
    architectureFlow: [
      { label: 'User Query', sublabel: 'Text / Voice UI', tone: 'neutral' },
      { label: 'Relevance Gate', sublabel: 'Domain check', tone: 'magenta' },
      { label: 'Hybrid Search', sublabel: '768d Vector + Text', tone: 'cyan' },
      { label: 'RRF + Rerank', sublabel: 'URL diversity', tone: 'cyan' },
      { label: 'Evidence Check', sublabel: 'Refuse if weak', tone: 'magenta' },
      { label: 'Grounded LLM', sublabel: 'Gemini / Groq', tone: 'neutral' },
    ],
    keyFeatures: [
      'Website crawler supporting robots.txt compliance, sitemap discovery, URL normalization, and rate limiting.',
      'Hybrid RAG combining MongoDB Atlas 768-dimension cosine vector search and full-text keyword search with Reciprocal Rank Fusion (RRF, k=60) and reranking.',
      'Pre-generation relevance gate and evidence sufficiency check to refuse out-of-scope or unsupported queries.',
      'Conversation memory with query rewriting, intent classification, and session-scoped chat history.',
      'Real-time multimodal voice support using Gemini Live WebSockets and Web Audio streaming.',
      'Session analytics drawer tracking message counts, token consumption, latency, and estimated API cost.',
      'Automated pytest suite covering crawler, chunking, embeddings, hybrid retrieval, voice architecture, and usage accounting.',
    ],
    databaseDetails:
      'MongoDB Atlas with dedicated collections for conversations, messages, rag_documents, rag_chunks (vector index on 768d embeddings + text index), crawl_runs, and chat_usage telemetry.',
    apiDetails:
      'FastAPI REST endpoints validated via Pydantic across chat (/chat), RAG crawl and reindexing (/rag/crawl/status, /rag/documents, /rag/reindex), voice session tokens and turn persistence (/voice/token, /voice/tool, /voice/message), and analytics (/conversations/{id}/analytics).',
    authDetails:
      'Uses environment-based provider API credentials and ephemeral short-lived session tokens issued by FastAPI for Gemini Live voice sessions; CORS configured for local development.',
    techStack: [
      'Python',
      'FastAPI',
      'MongoDB Atlas',
      'LangChain',
      'Gemini 2.5 Flash',
      'Groq Llama 3.3 70B',
      'Gemini Live',
      'Hybrid RAG',
      'Vector Search',
      'React 19',
      'TypeScript',
      'Tailwind CSS',
      'pytest',
    ],
    contributionNote:
      'Built solo during my Webandcrafts internship under senior mentor guidance, using AI-assisted development tools. Not deployed to live production.',
    contextBadge: 'Webandcrafts Internship',
    statusNote: 'Local / GitHub repository (not deployed live)',
    visualType: 'screenshot',
    coverImage: '/assets/projects/wac-welcome.webp',
    screenshots: [
      {
        src: '/assets/projects/wac-welcome.webp',
        alt: 'WAC AI Assistant welcome screen with quick-prompt cards and model selector',
        caption: 'Welcome screen with quick-action prompts, Gemini 2.5 / Groq switcher, and voice button.',
      },
      {
        src: '/assets/projects/wac-analytics.webp',
        alt: 'WAC AI Assistant conversation view with Session Analytics & Usage drawer open',
        caption: 'Active conversation paired with the Session Analytics & Usage drawer tracking tokens, latency, and cost.',
      },
      {
        src: '/assets/projects/wac-voice.webp',
        alt: 'WAC AI Assistant voice conversation mode active',
        caption: 'Gemini Live multimodal voice state integrated with the grounded RAG retriever tool.',
      },
    ],
    highlights: [
      { label: 'Backend', value: 'FastAPI + Pydantic' },
      { label: 'Retrieval', value: 'Hybrid Vector + Text' },
      { label: 'Providers', value: 'Gemini & Groq' },
      { label: 'Storage', value: 'MongoDB Atlas' },
    ],
  },
  {
    id: 'hospital-ai-platform',
    slug: 'hospital-ai-platform',
    index: '02',
    title: 'Hospital AI Platform',
    shortTitle: 'Hospital AI Platform',
    tagline:
      'Monorepo uniting a role-based Django REST hospital platform with an API-linked clinical audio transcription service.',
    category: 'Healthcare Systems',
    tier: 'Flagship',
    featured: true,
    repoUrl: 'https://github.com/saali05/hospital-ai-platform',
    summary:
      'An integrated healthcare software platform combining two services in one monorepo: a Django REST Framework + PostgreSQL + React hospital management system (services/hospital) and a companion DocAI medical transcription service (services/docai).',
    problem:
      'Hospital workflows span multiple staff roles while clinical note-taking remains time-intensive. Combining structured departmental operations with an audio-to-documentation companion service demonstrates multi-service backend architecture.',
    architectureOverview:
      'Two independently runnable Django services inside services/: hospital (DRF API, SimpleJWT, PostgreSQL, React 18 + Vite frontend, Celery/Redis config) and docai (DRF integration endpoints authenticated via API key, Groq Whisper + Llama structuring, ReportLab PDF export).',
    architectureFlow: [
      { label: 'React 18 UI', sublabel: 'Role dashboards', tone: 'neutral' },
      { label: 'Django REST API', sublabel: 'SimpleJWT + RBAC', tone: 'cyan' },
      { label: 'PostgreSQL', sublabel: '8 core HMS apps', tone: 'neutral' },
      { label: 'API Key Bridge', sublabel: 'HospitalConsultation', tone: 'magenta' },
      { label: 'DocAI Service', sublabel: 'Django 6.1', tone: 'cyan' },
      { label: 'Groq Pipeline', sublabel: 'Whisper + Llama', tone: 'magenta' },
    ],
    keyFeatures: [
      'Modular hospital apps: accounts, departments, doctors, patients, appointments, laboratory, pharmacy, and notifications.',
      'Doctor scheduling, leaves, hospital holidays, consultations, prescriptions, dispensing, and low-stock pharmacy tracking.',
      'Laboratory request workflow for pending tests, completed results, and report uploads.',
      'Role-based dashboards in React 18 with Axios token handling and protected routes.',
      'Companion DocAI service linking appointments via HospitalConsultation and API-key authenticated integration views.',
      'OpenAPI/Swagger schema support via drf-spectacular and filtering via django-filter.',
      'Email notification templates wired with Celery configuration (currently eager mode for local reliability).',
    ],
    databaseDetails:
      'PostgreSQL for services/hospital with relational schemas across 8 Django apps (custom User model, departments, doctor schedules, appointments, consultations, prescriptions, lab tests, medical records). DocAI service stores consultations and structured transcriptions independently.',
    apiDetails:
      'RESTful endpoints mounted under /api/accounts/, /api/ (patients, departments, doctors, appointments, laboratory, pharmacy), plus DocAI service-to-service endpoints (CreateHospitalConsultationAPIView, HospitalConsultationAudioAPIView) handling multipart audio uploads.',
    authDetails:
      'JWT authentication (djangorestframework-simplejwt with 60m access / 7d refresh rotation) and custom UserRole choices in code: ADMIN, DOCTOR, RECEPTIONIST, PATIENT, PHARMACIST, LAB_TECHNICIAN, and LABORATORY. DocAI integration endpoints enforce HospitalAPIKeyAuthentication.',
    techStack: [
      'Python',
      'Django 6',
      'Django REST Framework',
      'PostgreSQL',
      'SimpleJWT',
      'RBAC',
      'drf-spectacular',
      'Groq Whisper',
      'Groq Llama',
      'React 18',
      'Vite',
      'Tailwind CSS',
      'ReportLab',
    ],
    contributionNote:
      'Built solo as a learning monorepo using AI-assisted development tooling. Note: Celery and Redis are configured as exploratory integration rather than production-deployed workers. Not intended for real patient data.',
    contextBadge: 'Flagship Monorepo',
    statusNote: 'Learning project / GitHub only (not for clinical use)',
    visualType: 'screenshot',
    coverImage: '/assets/projects/carepulse-dashboard.webp',
    screenshots: [
      {
        src: '/assets/projects/carepulse-dashboard.webp',
        alt: 'CarePulse patient dashboard interface showing appointments, medical records, prescriptions, and lab reports',
        caption: 'CarePulse patient role dashboard built with React 18 and Tailwind CSS backed by Django REST APIs.',
      },
    ],
    relatedSlug: 'hospital-management-system',
    relatedLabel: 'View standalone HMS predecessor',
    highlights: [
      { label: 'Services', value: 'HMS + DocAI' },
      { label: 'Backend Apps', value: '8 HMS + DocAI' },
      { label: 'Database', value: 'PostgreSQL' },
      { label: 'Auth', value: 'JWT + API Key' },
    ],
  },
  {
    id: 'medai',
    slug: 'medai',
    index: '03',
    title: 'MedAI',
    shortTitle: 'MedAI',
    tagline:
      'AI-assisted medical transcription and clinical documentation system turning consultation audio into editable PDF records.',
    category: 'Healthcare Systems',
    tier: 'Flagship',
    featured: true,
    repoUrl: 'https://github.com/saali05/MedAI',
    summary:
      'My final academic project completed with mentorship at Self Stack. A Django web application that accepts consultation audio uploads, transcribes speech with Whisper large-v3, structures clinical fields via Llama 3.3 70B on Groq, and exports formatted PDF reports with QR codes.',
    problem:
      'Manual clinical documentation after patient consultations slows down workflows and increases clerical overhead. MedAI demonstrates an end-to-end backend pipeline from raw audio upload to searchable, editable clinical notes.',
    architectureOverview:
      'Organized across two Django modules (medtranscribe project configuration and transcription application) using Django ORM, signal-created doctor profiles, Groq AI API pipeline, ReportLab PDF generation, and Django Jazzmin dark-themed admin interface.',
    architectureFlow: [
      { label: 'Audio Upload', sublabel: 'Django media', tone: 'neutral' },
      { label: 'Whisper v3', sublabel: 'Groq STT', tone: 'cyan' },
      { label: 'Speaker Labels', sublabel: 'JSON transcript', tone: 'neutral' },
      { label: 'Llama 3.3 70B', sublabel: 'Clinical fields', tone: 'magenta' },
      { label: 'Review & Edit', sublabel: 'Doctor UI', tone: 'cyan' },
      { label: 'PDF + QR Code', sublabel: 'ReportLab export', tone: 'neutral' },
    ],
    keyFeatures: [
      'User registration, login, and automatic DoctorProfile creation via Django post_save signals.',
      'Consultation audio upload pipeline powered by Groq Whisper large-v3 transcription.',
      'Speaker-labeled JSON transcript storage and structured clinical field extraction (chief complaint, present illness, vitals, diagnosis, prescription, treatment plan, follow-up).',
      'Patient search, consultation history lookup, and inline editing of generated clinical records.',
      'Downloadable PDF clinical reports generated via ReportLab with embedded QR codes.',
      'Customized Django admin experience via django-jazzmin.',
    ],
    databaseDetails:
      'Configured with SQLite (db.sqlite3) via Django ORM in medtranscribe/settings.py. Core models include DoctorProfile, AudioRecord, Transcript, ClinicalDocument, and Transcription (with JSONField for speaker-labeled conversations).',
    apiDetails:
      'Server-rendered Django views and form workflows covering upload, detail inspection, editing, search, patient history, and PDF export endpoints; Django REST Framework installed alongside the core app.',
    authDetails:
      'Django session-based authentication with LOGIN_URL / LOGIN_REDIRECT_URL gating clinical record views and doctor profiles.',
    techStack: [
      'Python',
      'Django 6',
      'Django ORM',
      'Django REST Framework',
      'SQLite',
      'Groq API',
      'Whisper large-v3',
      'Llama 3.3 70B',
      'ReportLab',
      'qrcode',
      'Django Jazzmin',
    ],
    contributionNote:
      'Final academic project built solo during my Self Stack Python with AI Development internship under mentorship and guidance, using AI-assisted development tooling. Academic demonstration only — not for real patient data.',
    contextBadge: 'Final Academic Project · Self Stack',
    statusNote: 'Academic project / GitHub only (not deployed live)',
    visualType: 'medai-pipeline',
    screenshots: [],
    relatedSlug: 'hospital-ai-platform',
    relatedLabel: 'See integrated Hospital AI Platform',
    highlights: [
      { label: 'Role', value: 'Final Academic Project' },
      { label: 'AI Pipeline', value: 'Whisper + Llama' },
      { label: 'Database', value: 'SQLite (ORM)' },
      { label: 'Export', value: 'ReportLab PDF + QR' },
    ],
  },
  {
    id: 'hospital-management-system',
    slug: 'hospital-management-system',
    index: '04',
    title: 'Hospital Management System',
    shortTitle: 'Hospital Management System',
    tagline:
      'Standalone full-stack healthcare platform — the predecessor architecture that evolved into Hospital AI Platform.',
    category: 'Healthcare Systems',
    tier: 'Core',
    featured: false,
    repoUrl: 'https://github.com/saali05/hospital-management-system',
    summary:
      'The standalone Django REST Framework + PostgreSQL + React 18 healthcare management system developed prior to integrating the DocAI clinical transcription microservice in the Hospital AI Platform monorepo.',
    problem:
      'Coordinate multi-role clinical operations — from scheduling and doctor availability to prescriptions, pharmacy inventory, and lab test uploads — through a single role-secured API backend.',
    architectureOverview:
      '8 modular Django apps (accounts, departments, doctors, patients, appointments, laboratory, pharmacy, notifications) backed by PostgreSQL and paired with a React 18 + Vite + Tailwind role-based frontend.',
    architectureFlow: [
      { label: 'React Client', sublabel: '6 role layouts', tone: 'neutral' },
      { label: 'JWT Auth', sublabel: 'SimpleJWT', tone: 'magenta' },
      { label: 'DRF Modules', sublabel: '8 Django apps', tone: 'cyan' },
      { label: 'PostgreSQL', sublabel: 'Relational DB', tone: 'neutral' },
      { label: 'Email Templates', sublabel: 'Booking & cancel', tone: 'cyan' },
    ],
    keyFeatures: [
      'Complete appointment lifecycle with booking, cancellation, consultation records, and email notification templates.',
      'Doctor scheduling, leave tracking, and hospital holiday management.',
      'Patient medical records, appointment history, prescriptions, and lab reports.',
      'Pharmacy dispensing workflow with pending prescriptions and low-stock monitoring.',
      'Role-specific React layouts for Admin, Doctor, Patient, Pharmacist, and Laboratory staff.',
      'Dedicated services, serializers, and permissions layers across Django modules.',
    ],
    databaseDetails:
      'PostgreSQL relational database supporting accounts, departments, doctors, doctor leaves/holidays, patients, medical records, appointments, consultations, prescriptions, prescription items, lab tests, and pharmacy inventory.',
    apiDetails:
      'REST APIs organized per domain module under /api/ with Django REST Framework, serializers, django-filter support, and drf-spectacular integration.',
    authDetails:
      'Custom AbstractUser model with role-based permissions and SimpleJWT access/refresh token authentication.',
    techStack: [
      'Python',
      'Django',
      'Django REST Framework',
      'PostgreSQL',
      'SimpleJWT',
      'RBAC',
      'React 18',
      'Vite',
      'Tailwind CSS',
    ],
    contributionNote:
      'Solo build with AI-assisted development tooling. Standalone predecessor to Hospital AI Platform — Celery configuration is included as part of exploratory learning.',
    contextBadge: 'Predecessor to Hospital AI',
    statusNote: 'Local / GitHub repository (not deployed live)',
    visualType: 'screenshot',
    coverImage: '/assets/projects/carepulse-dashboard.webp',
    screenshots: [
      {
        src: '/assets/projects/carepulse-dashboard.webp',
        alt: 'CarePulse patient dashboard from the Hospital Management System frontend',
        caption: 'Standalone HMS React patient dashboard (shared UI foundation evolved into Hospital AI Platform).',
      },
    ],
    relatedSlug: 'hospital-ai-platform',
    relatedLabel: 'View upgraded Hospital AI Platform',
    highlights: [
      { label: 'Architecture', value: '8 Django Apps' },
      { label: 'Database', value: 'PostgreSQL' },
      { label: 'Frontend', value: 'React 18 + Vite' },
      { label: 'Evolution', value: 'Merged into Platform' },
    ],
  },
  {
    id: 'advanced-inventory-oms',
    slug: 'advanced-inventory-oms',
    index: '05',
    title: 'Advanced Inventory OMS',
    shortTitle: 'Inventory OMS',
    tagline:
      'Multi-warehouse order management system using atomic transactions and row-level locking for reliable stock reservation.',
    category: 'Backend & APIs',
    tier: 'Core',
    featured: true,
    repoUrl: 'https://github.com/saali05/advanced-inventory-oms',
    summary:
      'A Django 6 and Django REST Framework backend focused on multi-warehouse inventory integrity — tracking physical, reserved, and available stock with atomic order creation and row-level locking to prevent overselling.',
    problem:
      'Naive inventory updates allow race conditions where simultaneous orders reserve the same unit of stock. This OMS models distinct stock buckets per product-warehouse pair and validates stock inside an atomic transaction.',
    architectureOverview:
      'Clean service-layer Django project spanning accounts, warehouse, inventory, orders, reports, and core dashboard templates. Order creation wraps stock lookup with select_for_update() inside transaction.atomic().',
    architectureFlow: [
      { label: 'Order Request', sublabel: 'DRF API / Service', tone: 'neutral' },
      { label: 'transaction.atomic', sublabel: 'All-or-nothing', tone: 'cyan' },
      { label: 'select_for_update', sublabel: 'Row lock', tone: 'magenta' },
      { label: 'Reserve Stock', sublabel: 'Physical/Reserved', tone: 'cyan' },
      { label: 'Order + Items', sublabel: 'Decimal totals', tone: 'neutral' },
    ],
    keyFeatures: [
      'Multi-warehouse modeling with unique warehouse codes, cities, addresses, and active status flags.',
      'Inventory schema separating physical_stock, reserved_stock, and available_stock with a UniqueConstraint on (product, warehouse).',
      'Atomic order creation service (create_order) computing Decimal line-item subtotals and raising InsufficientStockError when stock runs short.',
      'Full OrderStatus lifecycle (PENDING, CONFIRMED, RESERVED, PICKING, PACKING, SHIPPED, DELIVERED, CANCELLED) and PaymentStatus choices.',
      'Clean separation of models, serializers, services, exceptions, and views across warehouse, inventory, and orders apps.',
      'Bootstrap-styled management sidebar and dashboard templates.',
    ],
    databaseDetails:
      'Configured with SQLite in oms/settings.py via Django ORM (note: PostgreSQL-ready row locking patterns via select_for_update() are used in order services). Models use DecimalField for prices/totals and on_delete=models.PROTECT for customer/product integrity.',
    apiDetails:
      'DRF API routes mounted under /api/ for inventory, warehouse, and orders management, plus core dashboard views.',
    authDetails:
      'Uses Django built-in authentication with settings.AUTH_USER_MODEL foreign-key ownership on customer orders.',
    techStack: [
      'Python',
      'Django 6',
      'Django REST Framework',
      'Django ORM',
      'SQLite',
      'Atomic Transactions',
      'HTML / CSS',
      'Bootstrap',
    ],
    contributionNote:
      'Solo backend-focused project built with AI-assisted development tooling. Note: repository settings currently use SQLite locally rather than Docker/Celery/Redis.',
    contextBadge: 'Backend Engineering Focus',
    statusNote: 'Local / GitHub repository (not deployed live)',
    visualType: 'oms-flow',
    screenshots: [],
    highlights: [
      { label: 'Consistency', value: 'transaction.atomic()' },
      { label: 'Concurrency', value: 'select_for_update()' },
      { label: 'Constraint', value: 'Unique (SKU, Hub)' },
      { label: 'Lifecycle', value: '8 Order States' },
    ],
  },
  {
    id: 'data-entry-model',
    slug: 'data-entry-model',
    index: '06',
    title: 'Data Entry Model',
    shortTitle: 'Data Entry NER Model',
    tagline:
      'Custom spaCy v3.8 Named Entity Recognition pipeline extracting structured payment fields from WhatsApp messages.',
    category: 'NLP / ML',
    tier: 'Core',
    featured: true,
    repoUrl: 'https://github.com/saali05/Data_Entry_Model',
    summary:
      'A custom NLP information extraction pipeline built with Python and spaCy (model V10) that parses unstructured WhatsApp-style financial transfer messages into structured JSON fields for downstream validation and storage.',
    problem:
      'Financial transfer requests shared over chat apps arrive in inconsistent free-text phrasing. Manual re-entry is error-prone; a custom NER model identifies exact entity spans regardless of formatting.',
    architectureOverview:
      'End-to-end src/ ML pipeline covering data preparation, train/validation/test splitting, spaCy NER training (en, version 3.8), evaluation, validation rules, inference prediction, and database integration helper.',
    architectureFlow: [
      { label: 'Raw Message', sublabel: 'WhatsApp text', tone: 'neutral' },
      { label: 'Tokenizer', sublabel: 'spaCy pipeline', tone: 'cyan' },
      { label: 'NER Model V10', sublabel: '4 custom labels', tone: 'magenta' },
      { label: 'Entity Spans', sublabel: 'Name, A/C, IFSC', tone: 'cyan' },
      { label: 'Validation', sublabel: 'Structured JSON', tone: 'neutral' },
    ],
    keyFeatures: [
      'Custom spaCy v3.8 NER model trained iteratively up to V10 on 363 annotated financial transfer examples.',
      'Extracts 4 entity types: NAME (beneficiary), ACCOUNT_NUMBER, IFSC_CODE, and numeric AMOUNT (excluding currency symbols).',
      'Clean train / validation / test split: 254 train, 54 validation, and 55 test examples stored as versioned JSON.',
      'Modular src/ scripts for data preparation, splitting, training, evaluation, prediction, validation, and database storage.',
      'Handles varied amount expressions including Rs., ₹, INR, rupees, commas, and shorthand like 25k / 20.5k.',
    ],
    databaseDetails:
      'Dataset stored in versioned JSON files under data/ (combined_annotations_v10.json, train_v10.json, validation_v10.json, test_v10.json), with src/database.py prepared for downstream persistence.',
    apiDetails:
      'CLI/Python inference module (src/predict.py) returning structured JSON objects ready to plug into a FastAPI or Django backend.',
    authDetails: 'Standalone NLP pipeline module without an exposed web server or auth layer.',
    techStack: [
      'Python',
      'spaCy 3.8',
      'NER / NLP',
      'NumPy',
      'Pandas',
      'Scikit-learn',
      'JSON Pipeline',
      'Git',
    ],
    contributionNote:
      'Solo NLP project built with AI-assisted development tooling. Repository documents the V10 dataset split; formal precision/recall/F1 benchmark numbers are not published in the repo.',
    contextBadge: 'Custom NLP Pipeline',
    statusNote: 'Local / GitHub repository (not deployed live)',
    visualType: 'ner-extractor',
    screenshots: [],
    highlights: [
      { label: 'Engine', value: 'spaCy v3.8 NER' },
      { label: 'Entities', value: '4 Financial Labels' },
      { label: 'Dataset (V10)', value: '363 Examples' },
      { label: 'Split', value: '254 / 54 / 55' },
    ],
  },
];
