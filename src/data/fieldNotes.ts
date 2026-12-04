export interface FieldNoteEntry {
  id: string;
  entryNumber: string;
  date: string;
  category: string;
  status: string;
  title: string;
  abstract: string;
  illustration: 'agents' | 'retrieval' | 'workflows' | 'architecture' | 'systems';
  notes: string[];
}

export const FIELD_NOTES: FieldNoteEntry[] = [
  {
    id: 'multi-agent-systems',
    entryNumber: 'No. 01',
    date: 'Autumn 2026',
    category: 'Agentic Systems',
    status: 'Working Inquiry',
    title: 'Exploring multi-agent systems.',
    abstract:
      'Notes on when decomposing a task across specialized agents clarifies reasoning versus when shared state overhead creates brittle coordination loops.',
    illustration: 'agents',
    notes: [
      'A recurring observation when prototyping multi-agent workflows is that autonomy without crisp state boundaries amplifies error compounding. If Agent A emits an ambiguous intermediate summary, Agent B treats it as ground truth.',
      'Current experiment: comparing a single tool-using orchestrator with explicit typed state transitions against peer-to-peer message passing across deterministic benchmarks.'
    ]
  },
  {
    id: 'retrieval-beyond-rag',
    entryNumber: 'No. 02',
    date: 'Autumn 2026',
    category: 'Information Retrieval',
    status: 'Active Reading',
    title: 'Understanding retrieval beyond basic RAG.',
    abstract:
      'Investigating why naive top-k chunk similarity breaks on multi-hop synthesis, and how structural metadata, graph traversal, and hybrid reranking restore precision.',
    illustration: 'retrieval',
    notes: [
      'Fixed-size token chunking treats prose like uniform gravel, splitting definitions from their qualifying conditions and tables from their headers.',
      'Exploring structure-aware indexing: preserving section hierarchies, cross-references, and lexical anchor terms alongside dense representations so retrieval respects document topology.'
    ]
  },
  {
    id: 'reliable-ai-workflows',
    entryNumber: 'No. 03',
    date: 'Summer 2026',
    category: 'Systems Reliability',
    status: 'Design Sketch',
    title: 'Designing reliable AI workflows.',
    abstract:
      'Treating language models as bounded stochastic subroutines inside deterministic state machines, complete with schema gates, retries, and fallback paths.',
    illustration: 'workflows',
    notes: [
      'Reliability in applied AI rarely comes from waiting for a smarter base model alone; it comes from surrounding probabilistic steps with invariants, typed contracts, and graceful degradation.',
      'Key principle under test: every generative step should declare its verifiable post-conditions before downstream execution is permitted.'
    ]
  },
  {
    id: 'software-architecture-experiments',
    entryNumber: 'No. 04',
    date: 'Summer 2026',
    category: 'Software Architecture',
    status: 'Notebook Entry',
    title: 'Experiments in software architecture.',
    abstract:
      'Comparing modular monoliths, hexagonal boundaries, and event-driven queues in small engineering teams where velocity and clarity matter equally.',
    illustration: 'architecture',
    notes: [
      'Distributed boundaries carry real operational tax. Often a strictly modular monolith with clean internal interfaces delivers the decoupling benefits of services without network serialization overhead.',
      'Documenting small reference implementations to examine how boundary discipline ages as requirements shift.'
    ]
  },
  {
    id: 'intelligent-systems-observations',
    entryNumber: 'No. 05',
    date: 'Spring 2026',
    category: 'Engineering Practice',
    status: 'Ongoing Log',
    title: 'Observations from building intelligent systems.',
    abstract:
      'Reflections on evaluation discipline, why latency shapes perceived intelligence, and the craft of designing interfaces that reveal uncertainty honestly.',
    illustration: 'systems',
    notes: [
      'An interface that hides uncertainty behind confident prose erodes user trust on the very first subtle hallucination. Editorial clarity (citing sources, surfacing confidence boundaries, and allowing easy inspection) changes how people collaborate with software.',
      'This notebook continues to evolve alongside new experiments and coursework.'
    ]
  }
];
