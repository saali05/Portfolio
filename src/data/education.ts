import { CertificateInfo } from './experience';

export interface EducationItem {
  id: string;
  degree: string;
  shortDegree: string;
  institution: string;
  specialization: string;
  period: string;
  status: string;
  highlights: string[];
}

export const EDUCATION: EducationItem[] = [
  {
    id: 'mca',
    degree: 'Master of Computer Applications (MCA)',
    shortDegree: 'MCA',
    institution: 'University of Calicut',
    specialization: 'Mathematics & Computer Science',
    period: 'August 2024 – March 2026',
    status: 'Completed',
    highlights: [
      'Completed final academic project (MedAI) — an AI-assisted medical transcription and clinical documentation platform built with Django and Groq APIs under Self Stack mentorship.',
      'Strengthened core foundations in software engineering, database systems, web development, and applied AI workflows.',
    ],
  },
  {
    id: 'bca',
    degree: 'Bachelor of Computer Applications (BCA)',
    shortDegree: 'BCA',
    institution: 'Yenepoya University',
    specialization: 'Big Data Analytics & Cloud Computing',
    period: 'September 2020 – July 2023',
    status: 'Completed',
    highlights: [
      'Built undergraduate foundation in programming (Python, Java, C, C++, SQL), relational databases, web fundamentals, and cloud computing.',
      'Specialized coursework in Big Data Analytics and Cloud Computing.',
    ],
  },
];

export const CERTIFICATIONS: CertificateInfo[] = [
  {
    id: 'wac-cert',
    title: 'Python Intern — Internship Certificate',
    issuer: 'Webandcrafts',
    reference: 'WAC/1473/9/26',
    issuedDate: 'September 22, 2026',
    pdfUrl: '/assets/certificates/webandcrafts-internship-certificate.pdf',
    previewUrl: '/assets/certificates/webandcrafts-internship-certificate.webp',
    fileName: 'Webandcrafts_Internship_Certificate.pdf',
  },
  {
    id: 'selfstack-cert',
    title: 'Python with AI Development — Certificate of Internship',
    issuer: 'Self Stack Hub LLP',
    reference: 'C7MQ4L9XH2VZ8P',
    pdfUrl: '/assets/certificates/selfstack-internship-certificate.pdf',
    previewUrl: '/assets/certificates/selfstack-internship-certificate.webp',
    fileName: 'SelfStack_Internship_Certificate.pdf',
  },
  {
    id: 'ict-cert',
    title: 'AWS (DevOps) — Certificate of Participation (Internship)',
    issuer: 'ICT Academy of Kerala',
    issuedDate: 'January 23, 2026',
    pdfUrl: '/assets/certificates/ict-academy-aws-devops-certificate.pdf',
    previewUrl: '/assets/certificates/ict-academy-aws-devops-certificate.webp',
    fileName: 'ICT_Academy_AWS_DevOps_Certificate.pdf',
  },
];
