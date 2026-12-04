import { motion } from 'motion/react';
import type { ProjectVolume } from '../data/projects';
import { FigureCaption } from './FigureCaption';

interface TechnicalDiagramProps {
  project: ProjectVolume;
}

export function TechnicalDiagram({ project }: TechnicalDiagramProps) {
  return (
    <figure className="my-8 border border-[#D6D6D6] bg-[#F4F4F4] p-5 md:p-7">
      <div className="mb-4 flex items-center justify-between border-b border-[#D6D6D6] pb-2 font-mono text-[11px] text-[#666666]">
        <span>Technical Plate · {project.romanNumeral}</span>
        <span>Schematic 1:1</span>
      </div>

      <div className="w-full overflow-x-auto bg-[#FFFFFF] border border-[#D6D6D6] p-3 md:p-5">
        {project.diagramType === 'paysure' && <PaySureSchematic />}
        {project.diagramType === 'cablering' && <CableRingSchematic />}
        {project.diagramType === 'opportunityiq' && <OpportunityIQSchematic />}
        {project.diagramType === 'fieldwork' && <FieldworkSchematic />}
      </div>

      <FigureCaption
        figureNumber={project.diagramNumber}
        title={project.diagramTitle}
        caption={project.diagramCaption}
      />
    </figure>
  );
}

function PaySureSchematic() {
  return (
    <svg viewBox="0 0 720 260" className="w-full min-w-[540px] h-auto block" role="img" aria-label="PaySure system architecture schematic">
      <defs>
        <marker id="arrow-ink" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#171717" />
        </marker>
        <marker id="arrow-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#D52232" />
        </marker>
      </defs>

      <rect x="20" y="68" width="135" height="90" fill="#FFFFFF" stroke="#171717" strokeWidth="1.2" />
      <text x="32" y="88" fontFamily="IBM Plex Mono, monospace" fontSize="10" fill="#D52232">01 / Ingest</text>
      <text x="32" y="112" fontFamily="EB Garamond, serif" fontSize="16" fill="#171717">Document Span</text>
      <text x="32" y="130" fontFamily="EB Garamond, serif" fontSize="16" fill="#171717">Normalization</text>
      <text x="32" y="148" fontFamily="IBM Plex Mono, monospace" fontSize="9" fill="#666666">PDF · Text · Coords</text>

      <motion.line
        x1="155" y1="113" x2="198" y2="113"
        stroke="#171717" strokeWidth="1.2" markerEnd="url(#arrow-ink)"
        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.7 }}
      />

      <rect x="202" y="68" width="148" height="90" fill="#FFFFFF" stroke="#D52232" strokeWidth="1.3" />
      <text x="214" y="88" fontFamily="IBM Plex Mono, monospace" fontSize="10" fill="#D52232">02 / Extraction</text>
      <text x="214" y="112" fontFamily="EB Garamond, serif" fontSize="16" fill="#171717">Schema-Typed</text>
      <text x="214" y="130" fontFamily="EB Garamond, serif" fontSize="16" fill="#171717">Claim Parser</text>
      <text x="214" y="148" fontFamily="IBM Plex Mono, monospace" fontSize="9" fill="#666666">Source-Span Pointers</text>

      <motion.line
        x1="350" y1="113" x2="393" y2="113"
        stroke="#171717" strokeWidth="1.2" markerEnd="url(#arrow-ink)"
        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.7, delay: 0.15 }}
      />

      <rect x="397" y="68" width="150" height="90" fill="#FFFFFF" stroke="#171717" strokeWidth="1.2" />
      <text x="409" y="88" fontFamily="IBM Plex Mono, monospace" fontSize="10" fill="#D52232">03 / Verification</text>
      <text x="409" y="112" fontFamily="EB Garamond, serif" fontSize="16" fill="#171717">Deterministic</text>
      <text x="409" y="130" fontFamily="EB Garamond, serif" fontSize="16" fill="#171717">Rule Invariants</text>
      <text x="409" y="148" fontFamily="IBM Plex Mono, monospace" fontSize="9" fill="#666666">Σ Line Items = Total</text>

      <motion.path
        d="M 547 92 H 592 V 56 H 612"
        fill="none" stroke="#171717" strokeWidth="1.2" markerEnd="url(#arrow-ink)"
        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.7, delay: 0.3 }}
      />
      <motion.path
        d="M 547 134 H 592 V 172 H 612"
        fill="none" stroke="#D52232" strokeWidth="1.2" strokeDasharray="4 3" markerEnd="url(#arrow-red)"
        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.7, delay: 0.3 }}
      />

      <rect x="616" y="26" width="88" height="58" fill="#171717" />
      <text x="626" y="48" fontFamily="IBM Plex Mono, monospace" fontSize="9" fill="#FFFFFF">04a / Pass</text>
      <text x="626" y="68" fontFamily="EB Garamond, serif" fontSize="14" fill="#FFFFFF">Ledger Commit</text>

      <rect x="616" y="144" width="88" height="58" fill="#FFFFFF" stroke="#D52232" strokeWidth="1.3" />
      <text x="626" y="166" fontFamily="IBM Plex Mono, monospace" fontSize="9" fill="#D52232">04b / Flag</text>
      <text x="626" y="186" fontFamily="EB Garamond, serif" fontSize="14" fill="#171717">Human Audit</text>

      <line x1="20" y1="226" x2="704" y2="226" stroke="#D6D6D6" strokeWidth="0.9" />
      <text x="20" y="244" fontFamily="IBM Plex Mono, monospace" fontSize="9.5" fill="#666666">
        Stochastic boundary: Stage 02 only · Deterministic invariants enforced prior to commit
      </text>
    </svg>
  );
}

function CableRingSchematic() {
  return (
    <svg viewBox="0 0 720 260" className="w-full min-w-[540px] h-auto block" role="img" aria-label="Cable Ring radial optimization schematic">
      <g transform="translate(150, 130)">
        <circle cx="0" cy="0" r="95" fill="none" stroke="#D6D6D6" strokeWidth="0.9" strokeDasharray="3 3" />
        <motion.circle
          cx="0" cy="0" r="68" fill="none" stroke="#D52232" strokeWidth="1.5"
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1 }}
        />
        <motion.line
          x1="-59" y1="-34" x2="59" y2="34"
          stroke="#171717" strokeWidth="1.2" strokeDasharray="4 3"
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.8, delay: 0.2 }}
        />
        <line x1="0" y1="-68" x2="0" y2="-95" stroke="#171717" strokeWidth="1" />
        <line x1="59" y1="-34" x2="84" y2="-48" stroke="#171717" strokeWidth="1" />
        <line x1="-59" y1="34" x2="-84" y2="48" stroke="#171717" strokeWidth="1" />

        <circle cx="0" cy="-68" r="5" fill="#171717" />
        <circle cx="59" cy="-34" r="4" fill="#FFFFFF" stroke="#D52232" strokeWidth="1.5" />
        <circle cx="59" cy="34" r="4" fill="#FFFFFF" stroke="#D52232" strokeWidth="1.5" />
        <circle cx="0" cy="68" r="4" fill="#FFFFFF" stroke="#D52232" strokeWidth="1.5" />
        <circle cx="-59" cy="34" r="4" fill="#FFFFFF" stroke="#D52232" strokeWidth="1.5" />
        <circle cx="-59" cy="-34" r="4" fill="#FFFFFF" stroke="#D52232" strokeWidth="1.5" />

        <circle cx="0" cy="-95" r="3" fill="#D52232" />
        <circle cx="84" cy="-48" r="3" fill="#D52232" />
        <circle cx="-84" cy="48" r="3" fill="#D52232" />

        <text x="-126" y="-88" fontFamily="IBM Plex Mono, monospace" fontSize="9.5" fill="#171717">01 · Primary Ring</text>
        <text x="-126" y="106" fontFamily="IBM Plex Mono, monospace" fontSize="9.5" fill="#D52232">deg(v) ≥ 2 on cycle</text>
      </g>

      <line x1="330" y1="24" x2="330" y2="236" stroke="#D6D6D6" strokeWidth="1" />

      <g transform="translate(365, 28)">
        <text x="0" y="14" fontFamily="IBM Plex Mono, monospace" fontSize="10" fill="#D52232">02 / Objective &amp; Convergence</text>
        <text x="0" y="38" fontFamily="EB Garamond, serif" fontSize="16" fontStyle="italic" fill="#171717">
          min Σ cᵢⱼ · xᵢⱼ + Σ dₖ · yₖ   s.t. 2-edge connectivity
        </text>

        <line x1="12" y1="184" x2="315" y2="184" stroke="#171717" strokeWidth="1" />
        <line x1="12" y1="68" x2="12" y2="184" stroke="#171717" strokeWidth="1" />

        <motion.path
          d="M 18 82 Q 88 94 148 134 T 302 152"
          fill="none" stroke="#D52232" strokeWidth="1.6"
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.1 }}
        />
        <line x1="18" y1="164" x2="302" y2="158" stroke="#171717" strokeWidth="1" strokeDasharray="4 3" />

        <text x="215" y="142" fontFamily="IBM Plex Mono, monospace" fontSize="8.5" fill="#D52232">Primal Tour</text>
        <text x="215" y="174" fontFamily="IBM Plex Mono, monospace" fontSize="8.5" fill="#171717">LP Dual Bound</text>
        <text x="12" y="204" fontFamily="IBM Plex Mono, monospace" fontSize="9" fill="#666666">Iterations / Lazy Subtour Cuts →</text>
      </g>
    </svg>
  );
}

function OpportunityIQSchematic() {
  return (
    <svg viewBox="0 0 720 260" className="w-full min-w-[540px] h-auto block" role="img" aria-label="Opportunity IQ vector matching schematic">
      <defs>
        <marker id="arrow-oiq" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#171717" />
        </marker>
      </defs>

      <rect x="20" y="38" width="150" height="156" fill="#FFFFFF" stroke="#171717" strokeWidth="1.2" />
      <text x="32" y="58" fontFamily="IBM Plex Mono, monospace" fontSize="10" fill="#D52232">01 / Facet Encoding</text>
      <rect x="32" y="74" width="126" height="28" fill="none" stroke="#D6D6D6" strokeWidth="1" />
      <text x="40" y="92" fontFamily="IBM Plex Mono, monospace" fontSize="9.5" fill="#171717">f₁: Core Skills</text>
      <rect x="32" y="110" width="126" height="28" fill="none" stroke="#D6D6D6" strokeWidth="1" />
      <text x="40" y="128" fontFamily="IBM Plex Mono, monospace" fontSize="9.5" fill="#171717">f₂: Domain Context</text>
      <rect x="32" y="146" width="126" height="28" fill="none" stroke="#D52232" strokeWidth="1" />
      <text x="40" y="164" fontFamily="IBM Plex Mono, monospace" fontSize="9.5" fill="#D52232">f₃: Hard Predicates</text>

      <motion.line
        x1="170" y1="116" x2="215" y2="116"
        stroke="#171717" strokeWidth="1.2" markerEnd="url(#arrow-oiq)"
        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.6 }}
      />

      <rect x="220" y="38" width="215" height="156" fill="#FFFFFF" stroke="#D52232" strokeWidth="1.3" />
      <text x="232" y="58" fontFamily="IBM Plex Mono, monospace" fontSize="10" fill="#D52232">02 / Hybrid Retrieval</text>

      <circle cx="285" cy="112" r="32" fill="none" stroke="#D6D6D6" strokeWidth="1" strokeDasharray="3 3" />
      <circle cx="365" cy="132" r="32" fill="none" stroke="#D52232" strokeWidth="1" />
      <line x1="288" y1="108" x2="362" y2="128" stroke="#D52232" strokeWidth="1.2" />
      <circle cx="288" cy="108" r="4" fill="#171717" />
      <circle cx="272" cy="124" r="3" fill="#171717" />
      <circle cx="362" cy="128" r="4.5" fill="#D52232" />
      <circle cx="378" cy="144" r="3" fill="#171717" />

      <text x="232" y="182" fontFamily="IBM Plex Mono, monospace" fontSize="9" fill="#666666">RRF(Dense ANN + BM25)</text>

      <motion.line
        x1="435" y1="116" x2="480" y2="116"
        stroke="#171717" strokeWidth="1.2" markerEnd="url(#arrow-oiq)"
        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.6, delay: 0.2 }}
      />

      <rect x="485" y="38" width="215" height="156" fill="#171717" />
      <text x="499" y="58" fontFamily="IBM Plex Mono, monospace" fontSize="10" fill="#D52232">03 / Attribution</text>
      <text x="499" y="84" fontFamily="EB Garamond, serif" fontSize="16" fill="#FFFFFF">Decomposed Fit</text>

      <line x1="499" y1="108" x2="664" y2="108" stroke="#FFFFFF" strokeWidth="3" />
      <text x="499" y="102" fontFamily="IBM Plex Mono, monospace" fontSize="8.5" fill="#B5B5B5">Capability Alignment</text>

      <line x1="499" y1="142" x2="620" y2="142" stroke="#D52232" strokeWidth="3" />
      <text x="499" y="136" fontFamily="IBM Plex Mono, monospace" fontSize="8.5" fill="#B5B5B5">Eligibility &amp; Constraints</text>

      <text x="499" y="176" fontFamily="IBM Plex Mono, monospace" fontSize="9" fill="#FFFFFF">Explicit Gap Report →</text>

      <text x="20" y="232" fontFamily="IBM Plex Mono, monospace" fontSize="9.5" fill="#666666">
        Hard metadata predicates filter candidate set prior to multi-factor reranking
      </text>
    </svg>
  );
}

function FieldworkSchematic() {
  return (
    <svg viewBox="0 0 720 260" className="w-full min-w-[540px] h-auto block" role="img" aria-label="Fieldwork production service boundary schematic">
      <defs>
        <marker id="arrow-fw" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#171717" />
        </marker>
      </defs>

      <rect x="20" y="42" width="142" height="124" fill="#FFFFFF" stroke="#171717" strokeWidth="1.2" />
      <text x="32" y="64" fontFamily="IBM Plex Mono, monospace" fontSize="10" fill="#D52232">01 / Ingress</text>
      <text x="32" y="90" fontFamily="EB Garamond, serif" fontSize="16" fill="#171717">Typed Contract</text>
      <text x="32" y="110" fontFamily="EB Garamond, serif" fontSize="16" fill="#171717">&amp; Timeout</text>
      <text x="32" y="148" fontFamily="IBM Plex Mono, monospace" fontSize="9" fill="#666666">Idempotency Key</text>

      <motion.line
        x1="162" y1="104" x2="212" y2="104"
        stroke="#171717" strokeWidth="1.2" markerEnd="url(#arrow-fw)"
        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.6 }}
      />

      <rect x="216" y="42" width="210" height="124" fill="#FFFFFF" stroke="#D52232" strokeWidth="1.3" />
      <text x="230" y="64" fontFamily="IBM Plex Mono, monospace" fontSize="10" fill="#D52232">02 / Service Core</text>
      <text x="230" y="92" fontFamily="EB Garamond, serif" fontSize="17" fill="#171717">Deterministic State</text>
      <text x="230" y="112" fontFamily="EB Garamond, serif" fontSize="17" fill="#171717">Transition Worker</text>
      <line x1="230" y1="130" x2="412" y2="130" stroke="#D6D6D6" strokeWidth="1" />
      <text x="230" y="148" fontFamily="IBM Plex Mono, monospace" fontSize="9" fill="#666666">Unit + Contract Test Gates</text>

      <motion.line
        x1="426" y1="104" x2="476" y2="104"
        stroke="#171717" strokeWidth="1.2" markerEnd="url(#arrow-fw)"
        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.6, delay: 0.15 }}
      />

      <rect x="480" y="42" width="220" height="56" fill="#171717" />
      <text x="494" y="64" fontFamily="IBM Plex Mono, monospace" fontSize="9.5" fill="#D52232">03 / Storage</text>
      <text x="494" y="84" fontFamily="EB Garamond, serif" fontSize="15" fill="#FFFFFF">Transactional State Ledger</text>

      <rect x="480" y="110" width="220" height="56" fill="#FFFFFF" stroke="#171717" strokeWidth="1.2" />
      <text x="494" y="132" fontFamily="IBM Plex Mono, monospace" fontSize="9.5" fill="#D52232">04 / Observability</text>
      <text x="494" y="152" fontFamily="EB Garamond, serif" fontSize="15" fill="#171717">Structured Trace &amp; Logs</text>

      <line x1="321" y1="166" x2="321" y2="200" stroke="#D52232" strokeWidth="1" strokeDasharray="3 3" />
      <line x1="321" y1="200" x2="590" y2="200" stroke="#D52232" strokeWidth="1" strokeDasharray="3 3" />
      <line x1="590" y1="200" x2="590" y2="166" stroke="#D52232" strokeWidth="1" strokeDasharray="3 3" />

      <text x="20" y="232" fontFamily="IBM Plex Mono, monospace" fontSize="9.5" fill="#666666">
        Correlation ID propagation across ingress, worker retries &amp; telemetry sinks
      </text>
    </svg>
  );
}
