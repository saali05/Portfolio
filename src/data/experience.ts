export interface CertificateInfo {
  id: string;
  title: string;
  issuer: string;
  reference?: string;
  issuedDate?: string;
  pdfUrl: string;
  previewUrl: string;
  fileName: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  shortOrg: string;
  duration: string;
  period: string;
  type: string;
  summary: string;
  responsibilities: string[];
  technologies: string[];
  skillsDeveloped: string[];
  honestyNote?: string;
  certificate?: CertificateInfo;
  relatedProjectSlug?: string;
  relatedProjectLabel?: string;
}

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'webandcrafts',
    role: 'Python Developer Intern',
    organization: 'Webandcrafts (WAC)',
    shortOrg: 'WAC',
    duration: '3 months',
    period: 'June 22, 2026 – September 22, 2026',
    type: 'Internship',
    summary:
      'Completed a 3-month mentor-guided Python backend internship focused on Django, FastAPI, REST APIs, database integration, authentication workflows, and grounded AI/RAG application development.',
    responsibilities: [
      'Built and tested REST API endpoints using Python, Django, and FastAPI under mentor guidance.',
      'Worked on backend application components covering database operations, authentication flows, and business logic.',
      'Built the WAC AI Assistant project during the internship with mentorship — integrating website crawling, Hybrid RAG, MongoDB Atlas, Gemini, and Groq.',
      'Debugged backend issues by tracing API requests, database state, and service-layer behavior.',
      'Tested CRUD workflows, authentication behavior, and API responses using Postman.',
    ],
    technologies: [
      'Python',
      'Django',
      'FastAPI',
      'REST APIs',
      'PostgreSQL',
      'MongoDB',
      'SQLite',
      'Postman',
      'Git',
      'GitHub',
      'React',
      'HTML',
      'CSS',
      'LLM / RAG',
    ],
    skillsDeveloped: [
      'Layered backend architecture',
      'API debugging and validation',
      'Database integration across SQL & NoSQL',
      'Grounded RAG pipeline engineering',
      'Technical documentation & version control',
    ],
    honestyNote:
      'All internship projects and APIs were developed in a mentored learning environment rather than live production deployments.',
    certificate: {
      id: 'wac-cert',
      title: 'Internship Certificate — Python Intern',
      issuer: 'Webandcrafts',
      reference: 'WAC/1473/9/26',
      issuedDate: 'September 22, 2026',
      pdfUrl: '/assets/certificates/webandcrafts-internship-certificate.pdf',
      previewUrl: '/assets/certificates/webandcrafts-internship-certificate.webp',
      fileName: 'Webandcrafts_Internship_Certificate.pdf',
    },
    relatedProjectSlug: 'wac-ai-assistant',
    relatedProjectLabel: 'Explore WAC AI Assistant',
  },
  {
    id: 'self-stack',
    role: 'Python with AI Development Intern',
    organization: 'Self Stack (Self Stack Hub LLP)',
    shortOrg: 'Self Stack',
    duration: '4 months',
    period: 'February 2026 – May 2026',
    type: 'Internship · Final Academic Project',
    summary:
      'Completed a Python with AI Development internship while building MedAI — my final academic project — with mentorship and technical guidance from the Self Stack team.',
    responsibilities: [
      'Developed MedAI, a Django-based medical transcription and clinical documentation platform, as my final academic project under mentorship.',
      'Built Django models, views, ORM queries, and structured clinical record workflows.',
      'Implemented user authentication, doctor profiles, patient search/history, and CRUD operations.',
      'Integrated audio-to-text transcription and clinical structuring workflows alongside PDF report export.',
    ],
    technologies: [
      'Python',
      'Django',
      'Django ORM',
      'SQLite',
      'Groq API',
      'Whisper',
      'Llama',
      'ReportLab',
      'HTML',
      'CSS',
    ],
    skillsDeveloped: [
      'End-to-end academic project delivery',
      'Django ORM & model relationships',
      'Integrating external AI APIs into web apps',
      'Authentication and form-based CRUD flows',
    ],
    honestyNote:
      'Completed as a mentored internship program centered on my final academic project.',
    certificate: {
      id: 'selfstack-cert',
      title: 'Certificate of Internship — Python with AI Development',
      issuer: 'Self Stack Hub LLP',
      reference: 'C7MQ4L9XH2VZ8P',
      pdfUrl: '/assets/certificates/selfstack-internship-certificate.pdf',
      previewUrl: '/assets/certificates/selfstack-internship-certificate.webp',
      fileName: 'SelfStack_Internship_Certificate.pdf',
    },
    relatedProjectSlug: 'medai',
    relatedProjectLabel: 'Explore MedAI Project',
  },
  {
    id: 'ict-academy',
    role: 'AWS (DevOps) Intern / Training',
    organization: 'ICT Academy of Kerala',
    shortOrg: 'ICT Academy',
    duration: '1 month',
    period: 'August 21, 2025 – September 21, 2025',
    type: 'Internship / Training',
    summary:
      'One-month foundational cloud and DevOps internship covering core AWS infrastructure concepts with hands-on console exercises.',
    responsibilities: [
      'Explored AWS fundamentals with practical focus on Amazon EC2 and AWS IAM.',
      'Practiced configuring IAM users, roles, and access permission policies in the AWS Management Console.',
      'Built foundational familiarity with cloud security principles and least-privilege access.',
    ],
    technologies: ['AWS', 'Amazon EC2', 'AWS IAM', 'DevOps Fundamentals'],
    skillsDeveloped: [
      'Cloud identity & access basics',
      'Virtual compute fundamentals (EC2)',
      'Structured permission modeling',
    ],
    certificate: {
      id: 'ict-cert',
      title: 'Certificate of Participation (Internship) — AWS (DevOps)',
      issuer: 'ICT Academy of Kerala',
      issuedDate: 'January 23, 2026',
      pdfUrl: '/assets/certificates/ict-academy-aws-devops-certificate.pdf',
      previewUrl: '/assets/certificates/ict-academy-aws-devops-certificate.webp',
      fileName: 'ICT_Academy_AWS_DevOps_Certificate.pdf',
    },
  },
];
