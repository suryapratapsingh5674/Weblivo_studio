import type { ProjectPreviewVariant } from "@/config/projects";

export function ProjectPreview({
  variant,
  compact = false,
  detail = false,
}: {
  variant: ProjectPreviewVariant;
  compact?: boolean;
  detail?: boolean;
}) {
  return (
    <div
      className={`relative w-full overflow-hidden rounded-xl border border-[#F4F4EF]/10 bg-[#111411] ${
        detail ? "mx-auto max-w-4xl" : ""
      }`}
    >
      <div
        className={`hover-scale-preview flex w-full flex-col justify-between p-4 sm:p-5 ${
          compact ? "min-h-[235px]" : "min-h-[260px] sm:min-h-[280px]"
        }`}
      >
        {variant === "api-guardian" && <ApiGuardianPreview />}
        {variant === "studynest" && <StudyNestPreview />}
        {variant === "insightboard" && <InsightBoardPreview />}
        {variant === "graphmind" && <GraphMindPreview />}
      </div>
    </div>
  );
}

function ApiGuardianPreview() {
  return (
    <div className="flex flex-1 flex-col justify-between gap-3.5 font-mono-tech text-[11px]">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#F4F4EF]/10 pb-2.5 text-[#A1A69F]">
        <span className="flex items-center gap-2 text-[#F4F4EF]">
          <span className="h-2 w-2 shrink-0 rounded-full bg-[#B7F36B]" />
          <span>guardian.errorMiddleware()</span>
        </span>
        <span className="rounded border border-[#F4F4EF]/15 px-2 py-0.5 text-[10px]">
          5xx Pipeline
        </span>
      </div>

      <div className="grid flex-1 grid-cols-1 gap-3 sm:grid-cols-12 items-stretch">
        {/* Express Sanitizer Card */}
        <div className="sm:col-span-7 flex flex-col justify-between gap-3 rounded-lg border border-[#F4F4EF]/10 bg-[#181B18] p-3.5">
          <div className="space-y-2">
            <div className="text-[10px] uppercase tracking-wider text-[#A1A69F]">
              Ingest &amp; Redact
            </div>
            <div className="space-y-1 rounded bg-[#101210] px-3 py-2.5 text-[10px] leading-relaxed text-[#F4F4EF]/85">
              <div>POST /api/orders -&gt; 500</div>
              <div className="text-[#A1A69F] break-words">
                auth_header: [REDACTED]
              </div>
              <div className="text-[#B7F36B]">
                fingerprint: hash(route + 500)
              </div>
            </div>
          </div>
          <div className="flex items-center justify-between text-[10px] text-[#A1A69F]">
            <span>Storm guard: 60s</span>
            <span className="text-[#B7F36B]">Non-blocking</span>
          </div>
        </div>

        {/* Expo Mobile Alert Card */}
        <div className="sm:col-span-5 flex flex-col justify-between gap-3 rounded-lg border border-[#B7F36B]/35 bg-[#192017] p-3.5">
          <div className="flex items-center justify-between gap-2">
            <span className="rounded bg-[#B7F36B] px-1.5 py-0.5 text-[9px] font-semibold text-[#101210]">
              PUSH
            </span>
            <span className="text-[9.5px] text-[#A1A69F]">Expo Companion</span>
          </div>
          <div className="space-y-1">
            <div className="font-sans text-xs font-semibold text-[#F4F4EF]">
              Unhandled 500 Alert
            </div>
            <div className="text-[10px] text-[#A1A69F]">
              TypeError in checkoutHandler
            </div>
          </div>
          <div className="border-t border-[#F4F4EF]/10 pt-2 text-[9.5px] text-[#B7F36B]">
            Inspect stack trace -&gt;
          </div>
        </div>
      </div>
    </div>
  );
}

function StudyNestPreview() {
  return (
    <div className="flex flex-1 flex-col justify-between gap-3.5 text-[11px]">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#F4F4EF]/10 pb-2.5 font-mono-tech text-[#A1A69F]">
        <span className="flex items-center gap-2 text-[#F4F4EF]">
          <span className="h-2 w-2 shrink-0 rounded-full bg-[#B7F36B]" />
          <span>Notebook // Distributed Systems</span>
        </span>
        <span className="rounded border border-[#B7F36B]/40 bg-[#B7F36B]/10 px-2 py-0.5 text-[10px] text-[#B7F36B]">
          MCP Active
        </span>
      </div>

      <div className="grid flex-1 grid-cols-1 gap-3 sm:grid-cols-12">
        {/* RAG Q&A panel */}
        <div className="sm:col-span-7 flex flex-col justify-between gap-3 rounded-lg border border-[#F4F4EF]/10 bg-[#181B18] p-3.5">
          <div className="space-y-2.5">
            <div className="rounded border border-[#F4F4EF]/10 bg-[#101210] px-2.5 py-2 text-[10px] text-[#A1A69F]">
              Q: How does Raft maintain leader election safety?
            </div>
            <div className="space-y-2 text-[10.5px] leading-relaxed text-[#F4F4EF]/90">
              <p>
                Candidates must obtain votes from a majority and hold up-to-date
                logs before assuming leadership.
              </p>
              <span className="inline-block rounded bg-[#B7F36B]/15 px-2 py-0.5 font-mono-tech text-[9.5px] text-[#B7F36B]">
                Cited · lecture_04.pdf (p. 12)
              </span>
            </div>
          </div>
          <div className="font-mono-tech text-[9.5px] text-[#A1A69F]">
            Qdrant 768-dim · Workers AI
          </div>
        </div>

        {/* Active Recall Card */}
        <div className="sm:col-span-5 flex flex-col justify-between gap-3 rounded-lg border border-[#F4F4EF]/10 bg-[#151815] p-3.5">
          <div className="font-mono-tech text-[9.5px] uppercase tracking-wider text-[#A1A69F]">
            Active Recall
          </div>
          <div className="space-y-2">
            <div className="rounded border border-[#F4F4EF]/12 bg-[#101210] p-2.5">
              <div className="text-[10px] font-medium text-[#F4F4EF]">
                Flashcards Deck
              </div>
              <div className="mt-1.5 h-1.5 w-3/4 rounded-full bg-[#B7F36B]/60" />
            </div>
            <div className="rounded border border-[#F4F4EF]/12 bg-[#101210] p-2.5">
              <div className="text-[10px] font-medium text-[#F4F4EF]">
                4-Option MCQ Mode
              </div>
              <div className="mt-1.5 h-1.5 w-1/2 rounded-full bg-[#F4F4EF]/25" />
            </div>
          </div>
          <div className="font-mono-tech text-[9.5px] text-[#B7F36B]">
            Summary · Cards · Quiz
          </div>
        </div>
      </div>
    </div>
  );
}

function InsightBoardPreview() {
  return (
    <div className="flex flex-1 flex-col justify-between gap-3.5 text-[11px]">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#F4F4EF]/10 pb-2.5 font-mono-tech">
        <div className="flex items-center gap-2 text-[#F4F4EF]">
          <span className="h-2 w-2 shrink-0 rounded-full bg-[#B7F36B]" />
          <span>Workspace: Multi-Tenant</span>
        </div>
        <span className="rounded border border-[#F4F4EF]/15 px-2 py-0.5 text-[10px] text-[#A1A69F]">
          RBAC: Admin · Analyst
        </span>
      </div>

      {/* Structural KPI blocks */}
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
        {["Paid Revenue", "Order Ledger", "AOV Pipeline"].map((label, idx) => (
          <div
            key={label}
            className="rounded-lg border border-[#F4F4EF]/10 bg-[#181B18] p-2.5"
          >
            <div className="text-[9.5px] text-[#A1A69F]">{label}</div>
            <div className="mt-2 flex items-center gap-1.5">
              <div
                className={`h-2 rounded-full ${
                  idx === 0
                    ? "w-4/5 bg-[#B7F36B]"
                    : idx === 1
                      ? "w-2/3 bg-[#F4F4EF]/70"
                      : "w-3/5 bg-[#F4F4EF]/45"
                }`}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-1 flex-col justify-between rounded-lg border border-[#F4F4EF]/10 bg-[#181B18] p-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2 font-mono-tech text-[9.5px] text-[#A1A69F]">
          <span>MongoDB $facet Aggregation Trend</span>
          <span className="text-[#B7F36B]">Minor-Unit Safe</span>
        </div>
        <svg viewBox="0 0 300 68" fill="none" className="mt-2 h-16 w-full">
          <path
            d="M 4 56 L 44 48 L 88 52 L 134 34 L 182 38 L 228 20 L 296 10"
            stroke="#B7F36B"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M 4 56 L 44 48 L 88 52 L 134 34 L 182 38 L 228 20 L 296 10 L 296 66 L 4 66 Z"
            fill="#B7F36B"
            fillOpacity="0.1"
          />
          <circle cx="296" cy="10" r="3.5" fill="#B7F36B" />
        </svg>
      </div>
    </div>
  );
}

function GraphMindPreview() {
  return (
    <div className="flex flex-1 flex-col justify-between gap-3.5 text-[11px]">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#F4F4EF]/10 pb-2.5 font-mono-tech text-[#A1A69F]">
        <span className="flex items-center gap-2 text-[#F4F4EF]">
          <span className="h-2 w-2 shrink-0 rounded-full bg-[#B7F36B]" />
          <span>FalkorDB Evidence Trace</span>
        </span>
        <span className="text-[10px] text-[#B7F36B]">Cypher Graph</span>
      </div>

      <div className="grid flex-1 grid-cols-1 gap-3 sm:grid-cols-12">
        <div className="sm:col-span-7 flex items-center justify-center rounded-lg border border-[#F4F4EF]/10 bg-[#181B18] p-3.5">
          <svg
            viewBox="0 0 220 112"
            fill="none"
            className="h-28 w-full max-w-[270px]"
          >
            <line
              x1="44"
              y1="56"
              x2="108"
              y2="28"
              stroke="#B7F36B"
              strokeOpacity="0.65"
              strokeWidth="1.5"
            />
            <line
              x1="44"
              y1="56"
              x2="112"
              y2="84"
              stroke="#F4F4EF"
              strokeOpacity="0.35"
              strokeWidth="1.5"
            />
            <line
              x1="108"
              y1="28"
              x2="176"
              y2="56"
              stroke="#B7F36B"
              strokeOpacity="0.65"
              strokeWidth="1.5"
            />
            <circle
              cx="44"
              cy="56"
              r="18"
              fill="#101210"
              stroke="#F4F4EF"
              strokeOpacity="0.5"
            />
            <text
              x="44"
              y="59"
              textAnchor="middle"
              fill="#F4F4EF"
              fontSize="8"
              fontFamily="monospace"
            >
              App
            </text>
            <circle cx="108" cy="28" r="19" fill="#1B2416" stroke="#B7F36B" />
            <text
              x="108"
              y="31"
              textAnchor="middle"
              fill="#B7F36B"
              fontSize="7.2"
              fontFamily="monospace"
            >
              Socket
            </text>
            <circle
              cx="112"
              cy="84"
              r="17"
              fill="#101210"
              stroke="#F4F4EF"
              strokeOpacity="0.4"
            />
            <text
              x="112"
              y="87"
              textAnchor="middle"
              fill="#A1A69F"
              fontSize="7.5"
              fontFamily="monospace"
            >
              Redis
            </text>
            <circle
              cx="176"
              cy="56"
              r="20"
              fill="#101210"
              stroke="#B7F36B"
              strokeOpacity="0.6"
            />
            <text
              x="176"
              y="59"
              textAnchor="middle"
              fill="#F4F4EF"
              fontSize="7"
              fontFamily="monospace"
            >
              Session
            </text>
          </svg>
        </div>

        <div className="sm:col-span-5 flex flex-col justify-between gap-3 rounded-lg border border-[#F4F4EF]/10 bg-[#151815] p-3.5 font-mono-tech">
          <div className="text-[9.5px] uppercase tracking-wider text-[#A1A69F]">
            Retrieved Edges
          </div>
          <div className="space-y-1.5 text-[10px]">
            <div className="rounded bg-[#101210] px-2.5 py-1.5 text-[#F4F4EF]">
              -[:USES]-&gt; Socket.IO
            </div>
            <div className="rounded bg-[#101210] px-2.5 py-1.5 text-[#B7F36B]">
              -[:SUPPORTS]-&gt; State
            </div>
          </div>
          <div className="text-[9.5px] text-[#A1A69F]">Cross-session recall</div>
        </div>
      </div>
    </div>
  );
}
