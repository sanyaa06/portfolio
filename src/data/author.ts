export interface TimelineEntry {
  period: string;
  role: string;
  context: string;
  summary: string;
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
  role: 'Computer Science Student, AI & Software Engineering',
  location: 'Available for Internships & New Grad Roles · 2026',
  bioParagraphs: [
    'I am a Computer Science student drawn to the boundary where mathematical rigor meets practical software craft. My work focuses on artificial intelligence, intelligent systems, and the underlying engineering architecture that makes complex tools dependable.',
    'Rather than viewing software and AI as separate disciplines, I treat intelligent behavior as a systems problem: how data flows, how models are constrained by deterministic invariants, and how interfaces communicate clarity to the people using them.'
  ],
  interests: [
    'Agentic AI',
    'Intelligent systems',
    'Backend engineering',
    'Software architecture',
    'Mathematical optimization',
    'Open-source software'
  ],
  timeline: [
    {
      period: '2026 - Present',
      role: 'Independent Systems & AI Research',
      context: 'Personal Monograph Series',
      summary:
        'Designing and documenting applied AI pipelines, constrained matching engines, and combinatorial optimization solvers.'
    },
    {
      period: '2025',
      role: 'Software Engineering Intern',
      context: 'Production Engineering Team (Vol. IV: Fieldwork)',
      summary:
        'Built and tested backend service workflows, enforced typed API contracts, and improved system observability across production deployments.'
    },
    {
      period: '2024 - 2028',
      role: 'B.S. in Computer Science (In Progress)',
      context: 'Algorithms, Systems, Artificial Intelligence & Optimization',
      summary:
        'Focused coursework in machine learning, distributed systems, data structures, linear optimization, and software design.'
    }
  ] as TimelineEntry[],
  links: {
    email: 'sanyasrivastava1@gmail.com',
    github: 'https://github.com/sanyasrivastava',
    linkedin: 'https://linkedin.com/in/sanyasrivastava'
  }
};

export const CV_DOCUMENTS: Record<'ai' | 'swe', CVDocument> = {
  ai: {
    id: 'ai',
    title: 'Curriculum Vitae: AI Engineering',
    subtitle: 'Applied Artificial Intelligence, Agentic Workflows & Retrieval Systems',
    focusSummary:
      'Computer Science student focusing on verifiable AI pipelines, hybrid retrieval architectures, structured LLM orchestration, and mathematical optimization.',
    education: {
      degree: 'Bachelor of Science in Computer Science (Expected 2028)',
      institution: 'University / Department of Computer Science (Editable)',
      period: '2024 - 2028',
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
        organization: 'Engineering Organization (Vol. IV: Fieldwork)',
        period: 'Summer 2025',
        highlights: [
          'Developed production backend services with strict schema validation, deterministic error handling, and structured observability.',
          'Collaborated with senior engineers through design reviews, automated testing suites, and incremental production releases.'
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
      'Computer Science student specializing in reliable backend engineering, modular software architecture, typed APIs, and production-grade web systems.',
    education: {
      degree: 'Bachelor of Science in Computer Science (Expected 2028)',
      institution: 'University / Department of Computer Science (Editable)',
      period: '2024 - 2028',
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
        organization: 'Engineering Organization (Vol. IV: Fieldwork)',
        period: 'Summer 2025',
        highlights: [
          'Engineered resilient backend endpoints and asynchronous workflows prioritizing idempotency, clear API contracts, and graceful fault handling.',
          'Expanded automated unit and contract test coverage while instrumenting structured logging for production debugging.'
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
