export interface TimelineEntry {
  period: string;
  role: string;
  context: string;
  summary: string;
  location?: string;
  achievements?: string[];
  technologies?: string;
  projectSlug?: string;
}

export interface CVDocument {
  id: 'ai' | 'swe';
  title: string;
  subtitle: string;
  focusSummary: string;
  education: {
    degree: string;
    institution: string;
    period: string;
    coursework: string[];
  };
  experience: {
    role: string;
    organization: string;
    period: string;
    highlights: string[];
  }[];
  selectedProjects: {
    title: string;
    domain: string;
    highlights: string[];
  }[];
  technicalFocus: {
    label: string;
    items: string;
  }[];
}

export const AUTHOR_PROFILE = {
  name: 'Sanya Srivastava',
  role: 'AI & Software Engineering',
  location: 'Bengaluru, India · Open to internships',
  bioParagraphs: [
    "I'm an Information Technology undergraduate at Manipal Institute of Technology, Bengaluru.",
    "I'm particularly interested in artificial intelligence, backend engineering and software reliability. I enjoy working on projects that challenge me to learn something new, whether that's designing a reliable payment system, experimenting with AI agents or solving an optimization problem.",
    'I like understanding how things work beyond the surface and exploring the engineering decisions that make software reliable and useful.',
    'Outside of technology, I enjoy playing basketball and reading books.',
    "I'm currently looking for internship opportunities where I can contribute to meaningful projects, learn from experienced engineers and grow as a developer."
  ],
  interests: [
    'Artificial intelligence',
    'Agentic AI',
    'Backend engineering',
    'Software reliability',
    'Intelligent systems',
    'Mathematical optimization'
  ],
  timeline: [
    {
      period: 'June 2026 to July 2026',
      role: 'Software Engineering Intern',
      context: 'GAIL (India) Limited',
      location: 'Jaipur, India',
      summary:
        'Developed an employee transfer automation and PC logistics optimization system covering 50+ locations. Automated PDF document extraction and developed a constraint-based inventory allocation engine using Google OR-Tools CP-SAT.',
      achievements: [
        'Reduced batch processing time from 3–4 hours to 44 seconds.',
        'Achieved a reported extraction recall of 97.6% across 41 evaluation records.',
        'Processed 80 employee records across four PDF documents.',
        'Generated 20 shipment recommendations across 18 routes.'
      ],
      technologies: 'Python, FastAPI, n8n, pdfplumber, Camelot, Google OR-Tools, Docker and Render.',
      projectSlug: 'fieldwork'
    }
  ] as TimelineEntry[],
  links: {
    email: 'sanyasrivastava1@gmail.com',
    github: 'https://github.com/sanyaa06',
    linkedin: 'https://www.linkedin.com/in/sanya-srivastava-005335387/'
  }
};

export const CV_DOCUMENTS: Record<'ai' | 'swe', CVDocument> = {
  ai: {
    id: 'ai',
    title: 'Curriculum Vitae: AI Engineering',
    subtitle: 'Applied Artificial Intelligence, Agentic Workflows & Retrieval Systems',
    focusSummary:
      'Information Technology undergraduate focusing on verifiable AI pipelines, hybrid retrieval architectures, structured LLM orchestration, and mathematical optimization.',
    education: {
      degree: 'Bachelor of Technology in Information Technology',
      institution: 'Manipal Institute of Technology, Bengaluru',
      period: '2024 to 2028',
      coursework: [
        'Artificial Intelligence',
        'Machine Learning',
        'Natural Language Processing',
        'Mathematical Optimization',
        'Algorithms & Complexity'
      ]
    },
    experience: [
      {
        role: 'Software Engineering Intern',
        organization: 'GAIL (India) Limited',
        period: 'June 2026 to July 2026',
        highlights: [
          'Developed employee transfer document processing and PC logistics allocation workflows across 50+ locations.',
          'Automated PDF extraction and developed a constraint-based inventory allocation engine using Google OR-Tools CP-SAT.',
          'Reported 44-second batch processing, 97.6% extraction recall across 41 records and 20 shipment recommendations across 18 routes.'
        ]
      }
    ],
    selectedProjects: [
      {
        title: 'PaySure: Verifiable AI Financial Extraction',
        domain: 'Applied AI & Verification',
        highlights: [
          'Architected a multi-stage extraction pipeline pairing schema-constrained LLM parsing with deterministic arithmetic and policy verification.',
          'Implemented source-span grounding and confidence-gated human review escalation for transparent auditability.'
        ]
      },
      {
        title: 'Opportunity IQ: Intelligent Matching & Retrieval',
        domain: 'Hybrid Retrieval & Ranking',
        highlights: [
          'Built a two-stage retrieval system combining faceted dense embeddings, lexical matching, and hard eligibility filtering.',
          'Designed itemized match explanations decomposing relevance across aligned capabilities and missing prerequisites.'
        ]
      },
      {
        title: 'Cable Ring: Combinatorial Network Optimization',
        domain: 'Mathematical Optimization',
        highlights: [
          'Formulated fault-tolerant ring network routing using Mixed-Integer Linear Programming with lazy subtour elimination and 2-opt heuristics.'
        ]
      }
    ],
    technicalFocus: [
      { label: 'AI & Retrieval', items: 'Structured LLM Pipelines, Agentic Workflows, Hybrid RAG, Vector Embeddings, Evaluation Design' },
      { label: 'Languages', items: 'Python, TypeScript, SQL, C++' },
      { label: 'Systems & Tools', items: 'FastAPI, Node.js, PostgreSQL, Docker, Git, PyTorch / SciPy' },
      { label: 'Methods', items: 'Schema Validation, MILP Optimization, Graph Algorithms, Deterministic Verification' }
    ]
  },
  swe: {
    id: 'swe',
    title: 'Curriculum Vitae: Software Engineering',
    subtitle: 'Backend Systems, Software Architecture & Full-Stack Engineering',
    focusSummary:
      'Information Technology undergraduate specializing in reliable backend engineering, modular software architecture, typed APIs, and production-grade web systems.',
    education: {
      degree: 'Bachelor of Technology in Information Technology',
      institution: 'Manipal Institute of Technology, Bengaluru',
      period: '2024 to 2028',
      coursework: [
        'Data Structures & Algorithms',
        'Operating Systems',
        'Database Management Systems',
        'Software Architecture',
        'Computer Networks'
      ]
    },
    experience: [
      {
        role: 'Software Engineering Intern',
        organization: 'GAIL (India) Limited',
        period: 'June 2026 to July 2026',
        highlights: [
          'Developed employee transfer document processing and PC logistics allocation workflows across 50+ locations.',
          'Automated PDF extraction and developed a constraint-based inventory allocation engine using Google OR-Tools CP-SAT.',
          'Reported 44-second batch processing, 97.6% extraction recall across 41 records and 20 shipment recommendations across 18 routes.'
        ]
      }
    ],
    selectedProjects: [
      {
        title: 'PaySure: Typed Verification Pipeline',
        domain: 'Backend & Workflow Architecture',
        highlights: [
          'Separated ingestion, normalization, and deterministic policy validation into modular, independently testable service stages.',
          'Enforced runtime type contracts and immutable audit-trail persistence across review state transitions.'
        ]
      },
      {
        title: 'Opportunity IQ: Retrieval API & Ranking Engine',
        domain: 'Search & API Engineering',
        highlights: [
          'Designed an API service separating offline corpus indexing from low-latency online filtering and multi-factor ranking.'
        ]
      },
      {
        title: 'Cable Ring: Graph Optimization Workbench',
        domain: 'Algorithms & Visualization',
        highlights: [
          'Implemented graph formulation engines, reproducible heuristic benchmarks, and interactive SVG topology inspection tools.'
        ]
      }
    ],
    technicalFocus: [
      { label: 'Languages', items: 'TypeScript, Python, SQL, Java / C++' },
      { label: 'Backend & Web', items: 'Node.js, Express, FastAPI, React, REST APIs, Relational Databases' },
      { label: 'Engineering Craft', items: 'Modular Architecture, Automated Testing, Idempotency, Observability, CI/CD' },
      { label: 'Foundations', items: 'Graph Algorithms, Concurrency, Combinatorial Optimization, System Design' }
    ]
  }
};
