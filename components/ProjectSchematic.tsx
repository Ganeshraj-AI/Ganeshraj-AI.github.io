import React from "react";

interface ProjectSchematicProps {
  type: "voice" | "eligibility" | "retrieval" | "vision" | "ringbuffer" | "pipeline";
  variant?: "card" | "case-study";
}

export function ProjectSchematic({
  type,
  variant = "card",
}: ProjectSchematicProps) {
  const heightClass = variant === "card" ? "h-44" : "h-64 sm:h-72";

  return (
    <div
      className={`relative w-full overflow-hidden rounded-xl border border-[var(--fa-border)] bg-[var(--fa-bg)] bg-paper-grid ${heightClass}`}
      aria-hidden="true"
    >
      <div className="pointer-events-none absolute top-2.5 left-3 font-mono-tech text-[10px] uppercase tracking-wider text-[var(--fa-fg3)]">
        DIAGRAM // {type.toUpperCase()}
      </div>

      {type === "voice" && (
        <svg viewBox="0 0 420 180" className="h-full w-full" fill="none">
          <rect x="16" y="60" width="78" height="54" rx="6" fill="var(--fa-surface)" stroke="var(--fa-border-strong)" />
          <text x="55" y="83" textAnchor="middle" fill="var(--fa-fg1)" fontSize="8.5" fontFamily="monospace">
            MIC 16kHz
          </text>
          <text x="55" y="97" textAnchor="middle" fill="var(--fa-fg3)" fontSize="7" fontFamily="monospace">
            queue.Queue
          </text>

          <path d="M94 87 H116" stroke="#2563EB" strokeWidth="1.4" />
          <circle cx="114" cy="87" r="2.2" fill="#2563EB" />

          <rect x="116" y="34" width="88" height="40" rx="6" fill="var(--fa-surface)" stroke="#2563EB" strokeOpacity="0.65" />
          <text x="160" y="51" textAnchor="middle" fill="var(--fa-fg1)" fontSize="8.5" fontFamily="monospace">
            SILERO VAD
          </text>
          <text x="160" y="64" textAnchor="middle" fill="#2563EB" fontSize="7" fontFamily="monospace">
            PyTorch · Gate 1
          </text>

          <rect x="116" y="102" width="88" height="40" rx="6" fill="var(--fa-surface)" stroke="var(--fa-border-strong)" />
          <text x="160" y="119" textAnchor="middle" fill="var(--fa-fg1)" fontSize="8.5" fontFamily="monospace">
            OPENWAKEWORD
          </text>
          <text x="160" y="132" textAnchor="middle" fill="var(--fa-fg3)" fontSize="7" fontFamily="monospace">
            ONNX · Gate 2
          </text>

          <path d="M160 74 V102" stroke="#2563EB" strokeWidth="1.2" />
          <path d="M204 122 H224 V87 H232" stroke="#2563EB" strokeWidth="1.4" />

          <rect x="232" y="60" width="88" height="54" rx="6" fill="var(--fa-surface)" stroke="#2563EB" strokeOpacity="0.7" />
          <text x="276" y="83" textAnchor="middle" fill="var(--fa-fg1)" fontSize="8.5" fontFamily="monospace">
            WHISPER INT8
          </text>
          <text x="276" y="97" textAnchor="middle" fill="#2563EB" fontSize="7" fontFamily="monospace">
            Local CPU STT
          </text>

          <path d="M320 87 H338" stroke="#2563EB" strokeWidth="1.4" />

          <rect x="338" y="60" width="68" height="54" rx="6" fill="var(--fa-surface)" stroke="var(--fa-border-strong)" />
          <text x="372" y="83" textAnchor="middle" fill="var(--fa-fg1)" fontSize="8" fontFamily="monospace">
            ALLOWLIST
          </text>
          <text x="372" y="97" textAnchor="middle" fill="var(--fa-fg3)" fontSize="7" fontFamily="monospace">
            Safe Exec
          </text>
        </svg>
      )}

      {type === "eligibility" && (
        <svg viewBox="0 0 420 180" className="h-full w-full" fill="none">
          <rect x="16" y="54" width="76" height="56" rx="6" fill="var(--fa-surface)" stroke="var(--fa-border-strong)" />
          <text x="54" y="78" textAnchor="middle" fill="var(--fa-fg1)" fontSize="8.5" fontFamily="monospace">
            PROFILE
          </text>
          <text x="54" y="92" textAnchor="middle" fill="var(--fa-fg3)" fontSize="7" fontFamily="monospace">
            Pydantic v2
          </text>

          <path d="M92 82 H114" stroke="#D97706" strokeWidth="1.4" />

          <rect x="114" y="54" width="88" height="56" rx="6" fill="var(--fa-surface)" stroke="#D97706" strokeOpacity="0.75" />
          <text x="158" y="78" textAnchor="middle" fill="var(--fa-fg1)" fontSize="8.5" fontFamily="monospace">
            RULE ENGINE
          </text>
          <text x="158" y="92" textAnchor="middle" fill="#D97706" fontSize="7" fontFamily="monospace">
            Hard Gate
          </text>

          <path d="M158 110 V136 H184" stroke="var(--fa-border-strong)" strokeDasharray="3 2" />
          <rect x="184" y="124" width="94" height="24" rx="4" fill="var(--fa-surface)" stroke="var(--fa-border)" />
          <text x="231" y="139" textAnchor="middle" fill="var(--fa-fg3)" fontSize="7.2" fontFamily="monospace">
            DROP NOT_ELIGIBLE
          </text>

          <path d="M202 82 H224" stroke="#D97706" strokeWidth="1.4" />

          <rect x="224" y="54" width="90" height="56" rx="6" fill="var(--fa-surface)" stroke="var(--fa-border-strong)" />
          <text x="269" y="76" textAnchor="middle" fill="var(--fa-fg1)" fontSize="8" fontFamily="monospace">
            14D FEATURISER
          </text>
          <text x="269" y="91" textAnchor="middle" fill="var(--fa-fg3)" fontSize="7" fontFamily="monospace">
            1.0 / 0.5 / 0.0
          </text>

          <path d="M314 82 H334" stroke="#D97706" strokeWidth="1.4" />

          <rect x="334" y="54" width="72" height="56" rx="6" fill="var(--fa-surface)" stroke="#111111" strokeOpacity="0.65" />
          <text x="370" y="76" textAnchor="middle" fill="var(--fa-fg1)" fontSize="8" fontFamily="monospace">
            LR RANKER
          </text>
          <text x="370" y="91" textAnchor="middle" fill="#111111" fontSize="7" fontFamily="monospace">
            0.85·P + 0.15
          </text>
        </svg>
      )}

      {type === "retrieval" && (
        <svg viewBox="0 0 420 180" className="h-full w-full" fill="none">
          <rect x="24" y="64" width="84" height="52" rx="6" fill="var(--fa-surface)" stroke="var(--fa-border-strong)" />
          <text x="66" y="86" textAnchor="middle" fill="var(--fa-fg1)" fontSize="9" fontFamily="monospace">
            FIXTURES
          </text>
          <text x="66" y="101" textAnchor="middle" fill="var(--fa-fg3)" fontSize="7.5" fontFamily="monospace">
            SHA-256 PINNED
          </text>

          <path d="M108 90 H144" stroke="#2563EB" strokeWidth="1.4" />
          <circle cx="144" cy="90" r="2.5" fill="#2563EB" />

          <rect x="148" y="34" width="106" height="44" rx="6" fill="var(--fa-surface)" stroke="#2563EB" strokeOpacity="0.6" />
          <text x="201" y="54" textAnchor="middle" fill="var(--fa-fg1)" fontSize="9" fontFamily="monospace">
            RETRIEVER EVAL
          </text>
          <text x="201" y="67" textAnchor="middle" fill="#2563EB" fontSize="7.5" fontFamily="monospace">
            Recall@K · MRR
          </text>

          <rect x="148" y="102" width="106" height="44" rx="6" fill="var(--fa-surface)" stroke="var(--fa-border-strong)" />
          <text x="201" y="122" textAnchor="middle" fill="var(--fa-fg1)" fontSize="9" fontFamily="monospace">
            MODEL RUNNER
          </text>
          <text x="201" y="135" textAnchor="middle" fill="var(--fa-fg3)" fontSize="7.5" fontFamily="monospace">
            Seed-Locked
          </text>

          <path d="M126 90 V56 H148" stroke="var(--fa-border-strong)" strokeWidth="1.2" />
          <path d="M126 90 V124 H148" stroke="var(--fa-border-strong)" strokeWidth="1.2" />
          <path d="M254 56 H282 V90 H298" stroke="#2563EB" strokeWidth="1.4" />
          <path d="M254 124 H282 V90" stroke="var(--fa-border-strong)" strokeWidth="1.2" />

          <rect x="298" y="58" width="98" height="64" rx="6" fill="var(--fa-surface)" stroke="var(--fa-border-strong)" />
          <text x="347" y="81" textAnchor="middle" fill="var(--fa-fg1)" fontSize="9" fontFamily="monospace">
            BOOTSTRAP DIFF
          </text>
          <text x="347" y="96" textAnchor="middle" fill="var(--fa-fg3)" fontSize="7.5" fontFamily="monospace">
            95% Paired CI
          </text>
          <text x="347" y="110" textAnchor="middle" fill="#2563EB" fontSize="7.5" fontFamily="monospace">
            PostgreSQL
          </text>
        </svg>
      )}

      {type === "vision" && (
        <svg viewBox="0 0 420 180" className="h-full w-full" fill="none">
          <rect x="24" y="48" width="76" height="76" rx="6" fill="var(--fa-surface)" stroke="var(--fa-border-strong)" />
          <line x1="62" y1="48" x2="62" y2="124" stroke="var(--fa-border)" />
          <line x1="24" y1="86" x2="100" y2="86" stroke="var(--fa-border)" />
          <rect x="44" y="66" width="32" height="32" stroke="#2563EB" strokeDasharray="3 2" />
          <text x="62" y="142" textAnchor="middle" fill="var(--fa-fg3)" fontSize="7.5" fontFamily="monospace">
            256x256 TILES
          </text>

          <path d="M100 86 H128" stroke="#2563EB" strokeWidth="1.4" />

          <polygon points="132,46 174,64 174,108 132,126" fill="var(--fa-surface)" stroke="var(--fa-border-strong)" />
          <rect x="182" y="70" width="30" height="32" rx="4" fill="var(--fa-surface)" stroke="#2563EB" />
          <polygon points="220,64 262,46 262,126 220,108" fill="var(--fa-surface)" stroke="var(--fa-border-strong)" />
          <line x1="152" y1="54" x2="242" y2="54" stroke="#2563EB" strokeOpacity="0.5" strokeDasharray="2 2" />
          <text x="197" y="142" textAnchor="middle" fill="var(--fa-fg3)" fontSize="7.5" fontFamily="monospace">
            INT8 ONNX U-NET
          </text>

          <path d="M262 86 H294" stroke="#2563EB" strokeWidth="1.4" />

          <rect x="298" y="48" width="94" height="76" rx="6" fill="var(--fa-surface)" stroke="var(--fa-border-strong)" />
          <path d="M318 102 C332 88, 344 74, 372 68" stroke="#2563EB" strokeWidth="2.2" />
          <circle cx="344" cy="82" r="14" stroke="#2563EB" strokeOpacity="0.45" strokeDasharray="2 2" />
          <text x="345" y="142" textAnchor="middle" fill="var(--fa-fg3)" fontSize="7.5" fontFamily="monospace">
            BOUNDARY MASK
          </text>
        </svg>
      )}

      {type === "ringbuffer" && (
        <svg viewBox="0 0 420 180" className="h-full w-full" fill="none">
          <rect x="24" y="34" width="176" height="34" rx="5" fill="var(--fa-surface)" stroke="#111111" strokeOpacity="0.7" />
          <text x="112" y="49" textAnchor="middle" fill="var(--fa-fg1)" fontSize="8.5" fontFamily="monospace">
            CACHE LINE 0: write_head (64B)
          </text>
          <text x="112" y="61" textAnchor="middle" fill="#111111" fontSize="7" fontFamily="monospace">
            memory_order_release
          </text>

          <rect x="220" y="34" width="176" height="34" rx="5" fill="var(--fa-surface)" stroke="var(--fa-border-strong)" />
          <text x="308" y="49" textAnchor="middle" fill="var(--fa-fg1)" fontSize="8.5" fontFamily="monospace">
            CACHE LINE 1: read_tail (64B)
          </text>
          <text x="308" y="61" textAnchor="middle" fill="var(--fa-fg3)" fontSize="7" fontFamily="monospace">
            memory_order_acquire
          </text>

          {[0, 1, 2, 3, 4, 5].map((idx) => {
            const x = 24 + idx * 62;
            const active = idx >= 1 && idx <= 3;
            return (
              <g key={idx}>
                <rect
                  x={x}
                  y="92"
                  width="56"
                  height="48"
                  rx="5"
                  fill="var(--fa-surface)"
                  stroke={active ? "#111111" : "var(--fa-border-strong)"}
                />
                <text
                  x={x + 28}
                  y="114"
                  textAnchor="middle"
                  fill="var(--fa-fg1)"
                  fontSize="8"
                  fontFamily="monospace"
                >
                  SLOT[{idx}]
                </text>
                <text
                  x={x + 28}
                  y="128"
                  textAnchor="middle"
                  fill={active ? "#111111" : "var(--fa-fg3)"}
                  fontSize="7"
                  fontFamily="monospace"
                >
                  {active ? "OCCUPIED" : "FREE"}
                </text>
              </g>
            );
          })}

          <path d="M112 68 V86 H114" stroke="#111111" strokeWidth="1.2" />
          <path d="M308 68 V86 H238" stroke="var(--fa-fg3)" strokeWidth="1.2" strokeDasharray="3 2" />
          <text x="210" y="160" textAnchor="middle" fill="var(--fa-fg3)" fontSize="7.5" fontFamily="monospace">
            POSIX shm_open + mmap ZERO-COPY ARENA
          </text>
        </svg>
      )}

      {type === "pipeline" && (
        <svg viewBox="0 0 420 180" className="h-full w-full" fill="none">
          <rect x="20" y="54" width="84" height="58" rx="6" fill="var(--fa-surface)" stroke="var(--fa-border-strong)" />
          <text x="62" y="78" textAnchor="middle" fill="var(--fa-fg1)" fontSize="8.5" fontFamily="monospace">
            INGEST GATE
          </text>
          <text x="62" y="93" textAnchor="middle" fill="var(--fa-fg3)" fontSize="7" fontFamily="monospace">
            Schema Check
          </text>

          <path d="M62 112 V136 H112" stroke="var(--fa-border-strong)" strokeDasharray="3 2" />
          <rect x="112" y="124" width="82" height="24" rx="4" fill="var(--fa-surface)" stroke="var(--fa-border-strong)" />
          <text x="153" y="139" textAnchor="middle" fill="var(--fa-fg3)" fontSize="7.5" fontFamily="monospace">
            DLQ QUARANTINE
          </text>

          <path d="M104 83 H136" stroke="#D97706" strokeWidth="1.4" />

          <rect x="136" y="54" width="118" height="58" rx="6" fill="var(--fa-surface)" stroke="#D97706" strokeOpacity="0.7" />
          <text x="195" y="78" textAnchor="middle" fill="var(--fa-fg1)" fontSize="8.5" fontFamily="monospace">
            POSTGRES PARTITIONS
          </text>
          <text x="195" y="93" textAnchor="middle" fill="#D97706" fontSize="7" fontFamily="monospace">
            Idempotent Upsert
          </text>

          <path d="M254 83 H288" stroke="#D97706" strokeWidth="1.4" />

          <rect x="288" y="54" width="112" height="58" rx="6" fill="var(--fa-surface)" stroke="var(--fa-border-strong)" />
          <text x="344" y="78" textAnchor="middle" fill="var(--fa-fg1)" fontSize="8.5" fontFamily="monospace">
            PARQUET SNAPSHOT
          </text>
          <text x="344" y="93" textAnchor="middle" fill="var(--fa-fg3)" fontSize="7" fontFamily="monospace">
            ASOF Temporal Join
          </text>
        </svg>
      )}
    </div>
  );
}
