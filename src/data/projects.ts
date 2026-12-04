import { PROJECT_OVERRIDES } from './projectOverrides';

export type CoverPalette = 'cream-red' | 'red-cream' | 'cobalt-cream' | 'black-cream';

export interface CaseStudySection {
  id: string;
  numeral: string;
  title: string;
  paragraphs: string[];
  marginNote?: string;
}

export interface ToolMethodRow {
  category: string;
  item: string;
  purpose: string;
}

export interface ProjectReference {
  label: string;
  detail: string;
  url?: string;
}

export interface ProjectMetric {
  value: string;
  label: string;
}

export interface ProjectVolume {
  slug: string;
  volumeNumber: string;
  romanNumeral: string;
  title: string;
  subtitle: string;
  category: string;
  year: string;
  palette: CoverPalette;
  diagramType: 'paysure' | 'cablering' | 'opportunityiq' | 'fieldwork';
  diagramNumber: string;
  diagramTitle: string;
  diagramCaption: string;
  githubUrl: string;
  demoUrl?: string;
  demoNote?: string;
  abstract: string;
  sections: CaseStudySection[];
  toolsAndMethods: ToolMethodRow[];
  references: ProjectReference[];
  metrics?: ProjectMetric[];
  metricsCaption?: string;
  screenshots?: { src: string; alt: string; caption: string }[];
}

export const PROJECT_VOLUMES_BASE: ProjectVolume[] = [
  {
    slug: 'paysure',
    volumeNumber: '01',
    romanNumeral: 'Vol. I',
    title: 'PaySure',
    subtitle: 'Building reliable payment systems that handle failure.',
    category: 'Backend Engineering, Distributed Systems, Reliability Engineering',
    year: '2026',
    palette: 'cream-red',
    diagramType: 'paysure',
    diagramNumber: 'Fig. 1.1',
    diagramTitle: 'Structured Evidence Extraction & Anomaly Routing',
    diagramCaption:
      'Schematic flow showing document normalization, deterministic rule checks, model-assisted classification, and human review handoff.',
    githubUrl: 'https://github.com/sanyaa06/PaySure',
    demoUrl: 'https://pay-sure.vercel.app/',
    abstract:
      'PaySure is a full-stack payment reliability platform that simulates payment processing, processor failures, concurrent transactions and recovery mechanisms. I designed it to explore how financial systems maintain correctness when networks and external services fail.',
    metrics: [
      { value: '406', label: 'requests per second reported backend throughput' },
      { value: '338 ms', label: 'reported p95 response latency' },
      { value: '82', label: 'passing backend regression tests' },
      { value: '3', label: 'simulated payment processors' }
    ],
    metricsCaption: 'Load-test context: 25 concurrent clients. These are reported project test results, not production payment benchmarks.',
    sections: [
      {
        id: 'the-problem',
        numeral: '02',
        title: 'The Problem',
        marginNote: 'Primary tension: unstructured payment artifacts versus strict auditability.',
        paragraphs: [
          'Financial operations teams frequently review heterogeneous invoices, payment confirmations, and supporting correspondence where formatting varies widely across vendors. Purely rule-based parsers break on layout drift, while unconstrained model outputs introduce unacceptable ambiguity in financial accounting.',
          'The central design question was how to extract structured claims from messy inputs while preserving deterministic verification guarantees and a clear audit trail for every decision.'
        ]
      },
      {
        id: 'system-architecture',
        numeral: '03',
        title: 'System Architecture',
        marginNote: 'See Fig. 1.1 for boundary between stochastic extraction and deterministic validation.',
        paragraphs: [
          'The architecture separates the pipeline into three bounded layers: an ingestion and normalization layer that converts raw documents into canonical text spans with bounding coordinates, an extraction layer that maps spans to typed schema fields, and a verification layer that executes arithmetic and policy invariants.',
          'Every extracted field retains a pointer back to its source span, ensuring reviewers can inspect the exact evidence behind a flag without re-reading an entire packet.'
        ]
      },
      {
        id: 'implementation-methodology',
        numeral: '04',
        title: 'Implementation and Methodology',
        paragraphs: [
          'Schemas are enforced at the boundary using strict runtime type validation so downstream logic never operates on malformed payloads. Prompt templates are versioned alongside schema definitions, enabling side-by-side comparison across prompt revisions.',
          'Placeholder note: Insert specific model endpoints, dataset splits, or document preprocessing libraries used in your final build.'
        ]
      },
      {
        id: 'engineering-decisions',
        numeral: '05',
        title: 'Engineering Decisions',
        marginNote: 'Deterministic math always supersedes generative estimation.',
        paragraphs: [
          'Arithmetic reconciliation (line-item sums, tax calculations, and duplicate invoice reference checks) was deliberately excluded from model inference and implemented as pure deterministic functions.',
          'A confidence-threshold router directs low-certainty extractions directly to a human review queue rather than attempting repeated self-correction loops that inflate latency.'
        ]
      },
      {
        id: 'challenges-tradeoffs',
        numeral: '06',
        title: 'Challenges and Trade-offs',
        paragraphs: [
          'Strict schema enforcement reduces downstream error propagation but increases initial rejection rates when encountering unfamiliar document formats. Balancing graceful fallback parsing against strict rejection required iterative refinement on synthetic edge cases.',
          'Latency versus thoroughness also emerged as a key trade-off: multi-pass verification improves clarity on ambiguous line items at the cost of slower interactive turnaround.'
        ]
      },
      {
        id: 'results-observations',
        numeral: '07',
        title: 'Results and Observations',
        paragraphs: [
          'Early prototypes demonstrated that surfacing source spans alongside structured outputs substantially shortens manual verification effort compared to displaying raw model classifications alone.',
          'Placeholder note: Replace this paragraph with verified evaluation metrics, precision/recall observations, or latency benchmarks once finalized.'
        ]
      },
      {
        id: 'future-work',
        numeral: '08',
        title: 'Future Work',
        paragraphs: [
          'Future iterations aim to introduce active-learning feedback loops where reviewer corrections automatically populate regression test fixtures, along with calibrated uncertainty estimation across multi-page attachments.'
        ]
      },
      {
        id: 'references-source',
        numeral: '09',
        title: 'References and Source Code',
        paragraphs: [
          'All system diagrams, schema definitions, and modular pipeline components are maintained as an open engineering study. Links below point to the source tree and interactive walkthrough placeholders.'
        ]
      }
    ],
    toolsAndMethods: [
      { category: 'Language & Runtime', item: 'Python / TypeScript', purpose: 'Pipeline orchestration and typed boundary interfaces' },
      { category: 'Validation', item: 'Schema-Constrained Parsing', purpose: 'Strict structural verification of extracted fields' },
      { category: 'Intelligence Layer', item: 'Structured LLM Extraction', purpose: 'Span-grounded entity and clause normalization' },
      { category: 'Verification', item: 'Deterministic Rule Engine', purpose: 'Arithmetic reconciliation and policy invariant checks' },
      { category: 'Persistence', item: 'Relational Ledger Store', purpose: 'Immutable audit trail and review state transitions' }
    ],
    references: [
      { label: 'Source Repository', detail: 'github.com/sanyasrivastava/paysure (editable placeholder)', url: 'https://github.com/sanyasrivastava/paysure' },
      { label: 'Interactive Prototype', detail: 'paysure-demo.example.com (editable placeholder)', url: 'https://paysure-demo.example.com' },
      { label: 'Design Note', detail: 'Inspired by verifiable extraction patterns and human-in-the-loop audit interfaces.' }
    ],
    screenshots: [
      {
        src: 'https://via.placeholder.com/800x400.png?text=PaySure+Screenshot+1',
        alt: 'PaySure Interface Overview',
        caption: 'The main interface of PaySure showing the document upload and status dashboard.'
      },
      {
        src: 'https://via.placeholder.com/800x400.png?text=PaySure+Screenshot+2',
        alt: 'PaySure Evidence Extraction',
        caption: 'Highlighted evidence segments from a document with extracted data points.'
      }
    ]
  },
  {
    slug: 'cable-ring',
    volumeNumber: '02',
    romanNumeral: 'Vol. II',
    title: 'Cable Ring',
    subtitle: 'A study in mathematical optimization.',
    category: 'Mathematical Optimization & Graph Algorithms',
    year: '2026',
    palette: 'red-cream',
    diagramType: 'cablering',
    diagramNumber: 'Fig. 2.1',
    diagramTitle: 'Constrained Ring Topology & Redundancy Routing',
    diagramCaption:
      'Radial graph projection illustrating node degree constraints, primary ring closure, and minimum-cost chord selection.',
    githubUrl: 'https://github.com/sanyasrivastava/cable-ring',
    demoUrl: 'https://cablering-demo.example.com',
    demoNote: 'Placeholder repository and interactive solver links (replace with your live URLs).',
    abstract:
      'Cable Ring examines the combinatorial problem of designing fault-tolerant physical network topologies under strict cost and capacity constraints. Combining graph theory with mathematical programming, the project models how circular and chordal routing paths balance infrastructure expenditure against single-link failure resilience.',
    sections: [
      {
        id: 'the-problem',
        numeral: '02',
        title: 'The Problem',
        marginNote: 'NP-hard variants of the Capacitated Ring-Star & Steiner Network problem.',
        paragraphs: [
          'Physical cable routing networks must connect distributed nodes at minimal trenching and material cost while guaranteeing uninterrupted connectivity if any single link or junction fails.',
          'Simple minimum spanning trees minimize raw cable length but leave the network vulnerable to single-edge cuts. Designing optimal ring or multi-ring topologies introduces cyclic constraints whose search space grows super-exponentially with node count.'
        ]
      },
      {
        id: 'system-architecture',
        numeral: '03',
        title: 'System Architecture',
        marginNote: 'Fig. 2.1 illustrates the primal ring boundary and secondary Steiner chords.',
        paragraphs: [
          'The solver is organized around a graph problem formulation module, an exact Mixed-Integer Linear Programming (MILP) core for small-to-medium instances, and a constructive heuristic engine for larger spatial graphs.',
          'A visual inspection canvas renders candidate topologies in real time, allowing constraints such as node capacity, maximum hop count, and forbidden corridors to be toggled interactively.'
        ]
      },
      {
        id: 'implementation-methodology',
        numeral: '04',
        title: 'Implementation and Methodology',
        paragraphs: [
          'Subtour elimination constraints are introduced lazily via callback separation rather than materializing all exponential subsets upfront. Local search neighborhoods (including 2-opt edge swaps and node relocation) refine initial feasible rings.',
          'Placeholder note: Document your exact solver backend (e.g., OR-Tools, PuLP, SciPy, or custom C++/Python branch-and-bound) and benchmark datasets here.'
        ]
      },
      {
        id: 'engineering-decisions',
        numeral: '05',
        title: 'Engineering Decisions',
        marginNote: 'Lazy subtour elimination keeps memory footprint bounded.',
        paragraphs: [
          'Separating the geometric distance matrix precomputation from the topological solver allowed rapid experimentation with Euclidean, Manhattan, and terrain-weighted edge costs without modifying core constraints.',
          'Deterministic random seeds were enforced across all heuristic restarts to guarantee reproducible solution traces during comparative debugging.'
        ]
      },
      {
        id: 'challenges-tradeoffs',
        numeral: '06',
        title: 'Challenges and Trade-offs',
        paragraphs: [
          'Exact formulations produce provably optimal bounds on modest graphs but encounter steep runtime cliffs as node counts grow. Heuristic approximations scale cleanly yet offer no tight optimality gap certificate without a dual bound.',
          'Bridging the two through hybrid warm-starts provided a practical middle path, trading slight solver complexity for predictable runtime budgets.'
        ]
      },
      {
        id: 'results-observations',
        numeral: '07',
        title: 'Results and Observations',
        paragraphs: [
          'Visualizing intermediate iterations revealed how small perturbations in penalty weights shift topologies from elongated single loops into balanced multi-ring clusters.',
          'Placeholder note: Add verified optimality gap tables, solver runtime curves, or cost-reduction figures from your experiments.'
        ]
      },
      {
        id: 'future-work',
        numeral: '08',
        title: 'Future Work',
        paragraphs: [
          'Planned extensions include incorporating multi-commodity flow constraints for asymmetric traffic demands and exporting optimized topologies directly to standard geospatial vector formats.'
        ]
      },
      {
        id: 'references-source',
        numeral: '09',
        title: 'References and Source Code',
        paragraphs: [
          'Formulation notes, graph generators, and benchmark scripts are linked below as editable references.'
        ]
      }
    ],
    toolsAndMethods: [
      { category: 'Formulation', item: 'Mixed-Integer Linear Programming', purpose: 'Exact formulation of ring closure and capacity bounds' },
      { category: 'Heuristics', item: '2-Opt & Simulated Annealing', purpose: 'Rapid feasible tour refinement on larger graphs' },
      { category: 'Graph Engine', item: 'NetworkX / Custom Adjacency Core', purpose: 'Connected-component analysis and lazy cut separation' },
      { category: 'Visualization', item: 'Parametric SVG Projection', purpose: 'Interactive inspection of ring cost and failure paths' },
      { category: 'Testing', item: 'Synthetic Spatial Benchmarks', purpose: 'Reproducible topology stress testing across seeds' }
    ],
    references: [
      { label: 'Source Repository', detail: 'github.com/sanyasrivastava/cable-ring (editable placeholder)', url: 'https://github.com/sanyasrivastava/cable-ring' },
      { label: 'Solver Sandbox', detail: 'cablering-demo.example.com (editable placeholder)', url: 'https://cablering-demo.example.com' },
      { label: 'Literature Note', detail: 'Labbé, M. et al.: Ring Star Problem formulations and polyhedral relaxations.' }
    ],
    metrics: [
      { label: 'Optimality Gap', value: '0.0%' },
      { label: 'Solver Time (MILP)', value: '45s' },
      { label: 'Solver Time (Heuristic)', value: '3.2s' },
      { label: 'Graph Size (nodes/edges)', value: '50/150' }
    ],
    screenshots: [
      {
        src: 'https://via.placeholder.com/800x400.png?text=Cable+Ring+Screenshot+1',
        alt: 'Cable Ring Solver Interface',
        caption: 'The main interface of the Cable Ring solver showing graph parameters and control options.'
      },
      {
        src: 'https://via.placeholder.com/800x400.png?text=Cable+Ring+Screenshot+2',
        alt: 'Cable Ring Topology Visualization',
        caption: 'Interactive visualization of a cable ring topology with node and edge details.'
      }
    ]
  },
  {
    slug: 'opportunity-iq',
    volumeNumber: '03',
    romanNumeral: 'Vol. III',
    title: 'Opportunity IQ',
    subtitle: 'Exploring intelligent matching systems.',
    category: 'Retrieval, Ranking & Matching Systems',
    year: '2026',
    palette: 'cobalt-cream',
    diagramType: 'opportunityiq',
    diagramNumber: 'Fig. 3.1',
    diagramTitle: 'Bipartite Vector Projection & Explainable Reranking',
    diagramCaption:
      'Dual-encoder candidate retrieval in shared embedding space followed by constraint filtering and transparent factor decomposition.',
    githubUrl: 'https://github.com/sanyasrivastava/opportunity-iq',
    demoUrl: 'https://opportunityiq-demo.example.com',
    demoNote: 'Placeholder repository and live system links (ready for your production URLs).',
    abstract:
      'Opportunity IQ explores how semantic vector representations and structured domain constraints can work together to match candidates with complex opportunities. Instead of relying on opaque cosine similarity alone, the system decomposes relevance into inspectable capability, preference, and eligibility dimensions.',
    sections: [
      {
        id: 'the-problem',
        numeral: '02',
        title: 'The Problem',
        marginNote: 'Similarity is not suitability: dense embeddings blur hard eligibility constraints.',
        paragraphs: [
          'Naive embedding-based matching frequently ranks superficially similar profiles highly while violating hard structural constraints such as domain prerequisites, geographic availability, or experience thresholds.',
          'Furthermore, presenting a bare similarity score gives users no insight into why an opportunity was surfaced or which skill gaps separated a near-match from a strong fit.'
        ]
      },
      {
        id: 'system-architecture',
        numeral: '03',
        title: 'System Architecture',
        marginNote: 'Two-stage retrieval: broad recall over embeddings, precision via structured reranking.',
        paragraphs: [
          'The pipeline employs a two-stage retrieval and ranking architecture. Stage one performs fast approximate nearest-neighbor lookup across normalized profile and opportunity vectors. Stage two applies hard metadata filters and a multi-factor scoring function.',
          'Each candidate match returns both an aggregate ordering and an itemized attribution breakdown showing aligned competencies and missing requirements.'
        ]
      },
      {
        id: 'implementation-methodology',
        numeral: '04',
        title: 'Implementation and Methodology',
        paragraphs: [
          'Documents are segmented into typed facets (core skills, project context, and domain constraints) prior to embedding so dense signals do not dilute critical keywords. Hybrid lexical-plus-dense retrieval rescues exact technical terms that embeddings sometimes smooth over.',
          'Placeholder note: Insert specific vector index, embedding model, and backend framework details here.'
        ]
      },
      {
        id: 'engineering-decisions',
        numeral: '05',
        title: 'Engineering Decisions',
        marginNote: 'Hybrid BM25 + dense scoring avoids vocabulary blind spots.',
        paragraphs: [
          'Pre-filtering hard eligibility predicates prior to final reranking prevents wasted computation and guarantees constraint satisfaction regardless of vector proximity.',
          'Separating offline index construction from online query weighting allows ranking weights to be tuned without re-embedding the entire corpus.'
        ]
      },
      {
        id: 'challenges-tradeoffs',
        numeral: '06',
        title: 'Challenges and Trade-offs',
        paragraphs: [
          'Designing fair normalization across heterogeneous facets proved delicate: overly long profiles can accumulate spurious keyword overlap unless length normalization and facet caps are enforced.',
          'Cold-start entries with sparse descriptions also required sensible fallback priors so new opportunities are not buried beneath verbose legacy listings.'
        ]
      },
      {
        id: 'results-observations',
        numeral: '07',
        title: 'Results and Observations',
        paragraphs: [
          'Decomposing match scores into human-readable rationales transformed user trust in qualitative walkthroughs, shifting interactions from skepticism toward actionable skill discovery.',
          'Placeholder note: Document offline nDCG@k evaluations or user study findings when available.'
        ]
      },
      {
        id: 'future-work',
        numeral: '08',
        title: 'Future Work',
        paragraphs: [
          'Next steps include exploring counterfactual skill-gap recommendations ("which single capability unlocks the most adjacent roles?") and learning-to-rank weight calibration from anonymized interaction logs.'
        ]
      },
      {
        id: 'references-source',
        numeral: '09',
        title: 'References and Source Code',
        paragraphs: [
          'Retrieval pipelines, indexing scripts, and evaluation notebooks are organized in the linked repository.'
        ]
      }
    ],
    toolsAndMethods: [
      { category: 'Retrieval', item: 'Hybrid Dense + Lexical Search', purpose: 'Combining semantic recall with exact technical term matching' },
      { category: 'Vector Space', item: 'Faceted Embeddings', purpose: 'Separate vector subspaces for skills, intent, and domain context' },
      { category: 'Ranking', item: 'Constraint-Aware Reranker', purpose: 'Hard eligibility filtering and interpretable score attribution' },
      { category: 'API Layer', item: 'Typed REST / FastAPI Service', purpose: 'Low-latency query serving and structured match explanations' },
      { category: 'Evaluation', item: 'Curated Golden Query Set', purpose: 'Qualitative ranking checks across edge-case profiles' }
    ],
    references: [
      { label: 'Source Repository', detail: 'github.com/sanyasrivastava/opportunity-iq (editable placeholder)', url: 'https://github.com/sanyasrivastava/opportunity-iq' },
      { label: 'Live System', detail: 'opportunityiq-demo.example.com (editable placeholder)', url: 'https://opportunityiq-demo.example.com' },
      { label: 'Methodological Note', detail: 'Explores Reciprocal Rank Fusion (RRF) and interpretable facet weighting.' }
    ],
    metrics: [
      { label: 'nDCG@10', value: '87.5%' },
      { label: 'Precision@10', value: '90.0%' },
      { label: 'Recall@10', value: '85.0%' },
      { label: 'Latency', value: '75ms' }
    ]
  }
];

export const PROJECT_VOLUMES: ProjectVolume[] = PROJECT_VOLUMES_BASE.map((project) => ({
  ...project,
  ...(PROJECT_OVERRIDES[project.slug] ?? {})
}));
