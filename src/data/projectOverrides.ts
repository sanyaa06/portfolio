import type { ProjectVolume } from './projects';

export const PROJECT_OVERRIDES: Partial<Record<string, Partial<ProjectVolume>>> = {
  paysure: {
    title: 'PaySure',
    subtitle: 'Building reliable payment systems that handle failure.',
    category: 'Backend Engineering, Distributed Systems, Reliability Engineering',
    year: '2026',
    githubUrl: 'https://github.com/sanyaa06/PaySure',
    demoUrl: 'https://pay-sure.vercel.app/',
    abstract: 'PaySure is a full-stack payment reliability platform that simulates payment processing, processor failures, concurrent transactions and recovery mechanisms. I designed it to explore how financial systems maintain correctness when networks and external services fail.',
    metrics: [
      { value: '406', label: 'requests per second reported backend throughput' },
      { value: '338 ms', label: 'reported p95 response latency' },
      { value: '82', label: 'passing backend regression tests' },
      { value: '3', label: 'simulated payment processors' }
    ],
    metricsCaption: 'Load-test context: 25 concurrent clients. These are reported project test results, not production payment benchmarks.',
    sections: [
      { id: 'why-built', numeral: '02', title: 'Why I Built It', paragraphs: ["What happens when a payment succeeds but the server never receives confirmation? Retrying the request could charge the customer twice, while doing nothing could leave the payment unresolved.", 'I built PaySure to explore these problems and understand how reliable payment infrastructure handles failures, concurrency and uncertain transaction outcomes.', 'The project evolved into a platform with payment processing, processor routing, fault injection, automated recovery and operational monitoring.'] },
      { id: 'how-it-works', numeral: '03', title: 'How It Works', paragraphs: ['PaySure provides a state-machine-driven payment workflow with authorization, capture, cancellation and refunds. Invalid state transitions are rejected, and PostgreSQL transactions coordinate financial state changes.'] },
      { id: 'architecture', numeral: '04', title: 'System Architecture', paragraphs: ['The React and TypeScript frontend communicates with a FastAPI REST backend. The backend separates payment processing, reliability controls, chaos experiments and processor routing. PostgreSQL stores persistent payment state, while Prometheus and Grafana support local observability.', 'An offline machine learning pipeline is kept separate from live routing.'] },
      { id: 'engineering-features', numeral: '05', title: 'Key Engineering Features', paragraphs: ['Idempotency controls prevent repeated logical operations from producing duplicate financial effects. PostgreSQL row-level locking coordinates concurrent requests, while atomic database transactions maintain consistency.', 'The reliability engine uses bounded retries, exponential backoff and jitter. Reconciliation handles uncertain processor outcomes instead of blindly repeating them.', 'Three simulated processors support round robin, lowest latency and reliability-aware routing. Circuit breakers isolate unhealthy processors and support controlled recovery.', 'The Chaos Lab tests outages, duplicate requests, lost responses and concurrent operations, with independent verification of persisted financial and state-transition invariants.', 'Prometheus metrics and Grafana dashboards track processor outcomes, latency, retries, recovery, circuit-breaker transitions and routing decisions in the local monitoring stack.'] },
      { id: 'ml', numeral: '06', title: 'Experimental Machine Learning', paragraphs: ['The offline pipeline explores processor failure prediction using historical telemetry. Logistic Regression and XGBoost were evaluated with synthetic data, chronological splits and leakage checks. Logistic Regression was selected during the reported offline evaluation.', 'This component is experimental and is not integrated into live payment routing. I do not consider it to have improved production reliability or success rates.'] },
      { id: 'challenges', numeral: '07', title: 'Technical Challenges', paragraphs: ['I focused on preventing duplicate financial effects, handling concurrent operations, recovering from unknown processor outcomes, designing safe processor failoff, independently verifying fault-injection correctness and separating experimental ML from production behaviour.'] },
      { id: 'status', numeral: '08', title: 'Current Status and Future Improvements', paragraphs: ['The platform currently demonstrates payment state transitions, fault handling, processor routing and monitoring. Future work may expand regression coverage and improve the offline evaluation workflow.'] },
      { id: 'references-source', numeral: '09', title: 'Source Code', paragraphs: ['The source repository and live application are linked near the project title.'] }
    ],
    toolsAndMethods: [
      { category: 'Backend', item: 'Python, FastAPI, SQLAlchemy, Alembic', purpose: 'Payment APIs and persistent state management' },
      { category: 'Frontend', item: 'React, TypeScript', purpose: 'Payment and operations interface' },
      { category: 'Data', item: 'PostgreSQL', purpose: 'Transactional financial state and concurrency control' },
      { category: 'Operations', item: 'Docker, Prometheus, Grafana', purpose: 'Local deployment and observability' },
      { category: 'Experimental ML', item: 'Logistic Regression, XGBoost', purpose: 'Offline processor-failure research using synthetic telemetry' },
      { category: 'Hosting', item: 'Vercel, Render', purpose: 'Frontend and backend deployment' }
    ]
  },
  'opportunity-iq': {
    title: 'Opportunity IQ',
    subtitle: 'Finding the right opportunities, not just more of them.',
    category: 'Agentic AI, RAG, Backend Engineering, Automation',
    githubUrl: 'https://github.com/sanyaa06/Opportunity-IQ',
    demoUrl: undefined,
    abstract: 'Opportunity IQ is a multi-agent job discovery and evaluation platform that helps candidates identify relevant opportunities using evidence from their resumes, skills and experience. It combines job ingestion, retrieval-augmented generation and specialized AI agents to evaluate eligibility, fit and application priority.',
    metrics: [
      { value: '3', label: 'specialized AI evaluation agents' },
      { value: '90%', label: 'reported duplicate reduction in earlier test runs' },
      { value: '3', label: 'evaluation dimensions: eligibility, fit and priority' }
    ],
    metricsCaption: 'The duplicate reduction figure came from earlier test runs. It is not a verified production benchmark.',
    sections: [
      { id: 'why-built', numeral: '02', title: 'Why I Built It', paragraphs: ['Searching for internships made me realize how much time goes into finding relevant opportunities rather than actually applying to them.', 'I wanted to build a system that could discover listings, filter irrelevant roles and explain why a particular opportunity was worth pursuing. Opportunity IQ uses specialized AI agents supported by evidence retrieved from a candidate profile.'] },
      { id: 'how-it-works', numeral: '03', title: 'How It Works', paragraphs: ['The current architecture includes ingestion adapters for Greenhouse, Lever and LinkedIn. Job data is extracted and normalized, duplicate opportunities are handled through deduplication and orchestration, then three agents evaluate eligibility, fit and priority.', 'Candidate resumes and profiles are semantically chunked and embedded for retrieval. Relevant evidence is supplied to the evaluation agents instead of relying only on unsupported model judgments.'] },
      { id: 'architecture', numeral: '04', title: 'System Architecture', paragraphs: ['FastAPI provides the application backend. PostgreSQL stores structured application data, Redis caches evaluations to reduce repeated processing, and Qdrant stores candidate evidence for retrieval. Hybrid retrieval and reranking are supplied architecture details whose implementation may need confirmation.', 'Earlier iterations included timezone-aware scheduling, cross-source deduplication and provider-level fault isolation. These capabilities are described without assuming a specific orchestration implementation.'] },
      { id: 'features', numeral: '05', title: 'Key Engineering Features', paragraphs: ['The Eligibility Agent evaluates strict requirements such as education, experience, location, visa restrictions and technical prerequisites.', 'The Fit Agent evaluates how candidate skills, projects, accomplishments and experience align with the role. The Priority Agent ranks opportunities according to strategic relevance and application value.', 'Private candidate resumes, profiles and generated outputs are excluded from Git tracking through .gitignore. This is a data-handling precaution, not a complete security system.'] },
      { id: 'challenges', numeral: '06', title: 'Technical Challenges', paragraphs: ['I am working through evaluating opportunities beyond keyword matching, grounding LLM reasoning in candidate evidence, normalizing multiple providers, detecting duplicates, separating eligibility from role fit, isolating provider failures and protecting private candidate information.'] },
      { id: 'status', numeral: '07', title: 'Current Status and Future Improvements', paragraphs: ['The GitHub repository contains the project source. Hybrid retrieval, reranking and all provider integrations should be distinguished by their implementation status as the project continues.'] },
      { id: 'references-source', numeral: '08', title: 'Source Code', paragraphs: ['The source repository is linked near the project title.'] }
    ],
    toolsAndMethods: [
      { category: 'Backend', item: 'Python, FastAPI, SQLAlchemy, Pydantic', purpose: 'Application services and structured data' },
      { category: 'AI', item: 'LLM agents, RAG', purpose: 'Evidence-grounded opportunity evaluation' },
      { category: 'Retrieval', item: 'Qdrant, embeddings', purpose: 'Candidate evidence storage and retrieval' },
      { category: 'Data', item: 'PostgreSQL, Redis', purpose: 'Structured storage and evaluation caching' },
      { category: 'Automation', item: 'Playwright, Docker', purpose: 'Provider automation and deployment tooling' }
    ]
  },
  fieldwork: {
    title: 'Employee Transfer & PC Logistics Automation',
    subtitle: 'Automating enterprise workflows and inventory allocation at GAIL India.',
    category: 'Software Engineering, Enterprise Automation, Constraint Optimization',
    year: '2026',
    githubUrl: '',
    demoUrl: undefined,
    abstract: 'During my internship at GAIL India, I developed a system to automate employee transfer document processing and computer inventory allocation across more than 50 locations. It extracts employee information from PDF transfer orders and recommends computer shipments based on inventory availability, employee requirements and geographic proximity.',
    metrics: [
      { value: '44 sec', label: 'automated batch processing time' },
      { value: '3-4 hrs', label: 'previous manual processing time' },
      { value: '97.6%', label: 'reported extraction recall across 41 records' },
      { value: '50+', label: 'locations covered geographically' }
    ],
    metricsCaption: 'Internship evaluation and benchmark results: 80 employee records across 4 PDFs, 20 recommended shipments across 18 routes. Processing-time reduction was approximately 99.6%. Recommended shipments were not necessarily physically executed.',
    sections: [
      { id: 'experience', numeral: '01', title: 'Experience', paragraphs: ['Software Engineering Intern', 'GAIL (India) Limited', 'Jaipur, India', 'June 2026 to July 2026'] },
      { id: 'why-built', numeral: '02', title: 'Why I Built It', paragraphs: ['Employee transfers create a logistical challenge because computer inventory needs to be redistributed between locations.', 'The existing workflow involved manually reviewing transfer documents, identifying computer requirements and coordinating shipments between locations with surplus and insufficient inventory.', 'I worked with the BIS Department and plant operations teams to understand these requirements and develop an automated solution.'] },
      { id: 'how-it-works', numeral: '03', title: 'How It Works', paragraphs: ['The system processes employee transfer PDFs, extracts structured employee and location records, combines them with inventory data and uses constraint optimization to recommend shipment allocations.'] },
      { id: 'architecture', numeral: '04', title: 'System Architecture', paragraphs: ['Employee transfer PDFs enter an n8n workflow and a FastAPI backend. pdfplumber and Camelot extract structured records. The extracted data is combined with computer inventory, location surplus and deficit information, and location data from OpenCage.', 'Google OR-Tools CP-SAT generates computer shipment recommendations. Docker and Render support containerization and deployment.'] },
      { id: 'features', numeral: '05', title: 'Key Engineering Features', paragraphs: ['n8n, pdfplumber and Camelot convert PDF information into structured records across document formats.', 'Google OR-Tools CP-SAT considers inventory availability, location deficits, employee requirements and geographic proximity. The exact mathematical objective and global optimality are not claimed beyond the implementation confirmed in the internship.', 'OpenCage geocoding includes failover mechanisms for geographic allocation decisions.'] },
      { id: 'challenges', numeral: '06', title: 'Technical Challenges', paragraphs: ['The main challenges were extracting reliable information from unstructured PDFs, handling varied tables, translating operational requirements into constraints, allocating inventory across locations, handling geocoding failures and developing around real organizational requirements.'] },
      { id: 'status', numeral: '07', title: 'Current Status', paragraphs: ['The internship project produced evaluated extraction and allocation results. These results describe the internship exercise and do not imply organization-wide deployment or physical execution of every recommended shipment.'] }
    ],
    toolsAndMethods: [
      { category: 'Backend', item: 'Python, FastAPI', purpose: 'Document-processing APIs and shipment logic' },
      { category: 'Automation', item: 'n8n, pdfplumber, Camelot', purpose: 'Workflow automation and PDF extraction' },
      { category: 'Optimization', item: 'Google OR-Tools CP-SAT', purpose: 'Constraint-based shipment recommendations' },
      { category: 'Geography', item: 'OpenCage', purpose: 'Geographic processing with failover' },
      { category: 'Deployment', item: 'Docker, Render', purpose: 'Containerization and hosted service delivery' }
    ],
    references: [
      { label: 'Organization', detail: 'GAIL (India) Limited' },
      { label: 'Role', detail: 'Software Engineering Intern' }
    ]
  }
};
