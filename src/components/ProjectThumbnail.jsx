/**
 * ProjectThumbnail.jsx
 * Custom SVG / CSS illustrations for each project.
 * Each thumbnail is unique, theme-aware and matches the project's nature.
 */

/* ── Helper: mini browser chrome shell ── */
const BrowserShell = ({ children, accent, bg = 'rgba(255,255,255,0.03)' }) => (
  <div
    className="relative w-full h-full overflow-hidden rounded-t-xl"
    style={{ background: bg }}
  >
    {/* Browser title bar */}
    <div
      className="absolute top-0 left-0 right-0 h-7 flex items-center gap-1.5 px-3"
      style={{ background: 'rgba(0,0,0,0.18)' }}
    >
      {['#ff5f57','#ffbd2e','#28c840'].map((c, i) => (
        <div key={i} className="w-2.5 h-2.5 rounded-full" style={{ background: c, opacity: 0.85 }} />
      ))}
      <div
        className="ml-3 h-3.5 rounded flex-1 max-w-32 opacity-30"
        style={{ background: accent }}
      />
    </div>
    <div className="absolute inset-0 top-7">{children}</div>
  </div>
);

/* ══════════════════════════════
   NEXUS — Real-Time Collaboration
   ══════════════════════════════ */
export const NexusThumbnail = ({ accent }) => (
  <BrowserShell accent={accent}>
    <div className="absolute inset-0 p-3 flex gap-2">
      {/* Sidebar */}
      <div className="w-12 h-full rounded-lg flex flex-col gap-1.5 p-1.5" style={{ background: 'rgba(0,0,0,0.25)' }}>
        {[0.9, 0.5, 0.5, 0.5, 0.5].map((o, i) => (
          <div key={i} className="h-6 w-full rounded" style={{ background: accent, opacity: o * 0.5 }} />
        ))}
        <div className="flex-1" />
        <div className="h-6 w-6 rounded-full mx-auto" style={{ background: accent, opacity: 0.6 }} />
      </div>
      {/* Main chat */}
      <div className="flex-1 flex flex-col gap-2">
        {/* Channel header */}
        <div className="h-5 rounded flex items-center gap-1.5" style={{ background: 'rgba(255,255,255,0.05)' }}>
          <div className="w-2 h-2 rounded-full ml-2" style={{ background: accent, opacity: 0.8 }} />
          <div className="h-2 w-16 rounded" style={{ background: 'rgba(255,255,255,0.15)' }} />
        </div>
        {/* Messages */}
        {[
          { w: 'w-3/4', right: false },
          { w: 'w-1/2', right: false },
          { w: 'w-2/3', right: true },
          { w: 'w-1/2', right: false },
          { w: 'w-3/5', right: true },
        ].map((m, i) => (
          <div key={i} className={`flex ${m.right ? 'justify-end' : ''} gap-1.5`}>
            {!m.right && <div className="w-4 h-4 rounded-full flex-shrink-0 mt-0.5" style={{ background: accent, opacity: 0.5 + i * 0.08 }} />}
            <div
              className={`${m.w} h-5 rounded-lg`}
              style={{
                background: m.right ? accent : 'rgba(255,255,255,0.08)',
                opacity: m.right ? 0.65 : 1,
              }}
            />
          </div>
        ))}
        {/* Typing indicator */}
        <div className="flex gap-1 items-center ml-5">
          {[0, 1, 2].map(i => (
            <div key={i} className="w-1.5 h-1.5 rounded-full" style={{ background: accent, opacity: 0.5, animationDelay: `${i * 0.2}s` }} />
          ))}
        </div>
        {/* Input */}
        <div className="mt-auto h-6 rounded-lg border flex items-center px-2 gap-2" style={{ borderColor: `${accent}30`, background: 'rgba(255,255,255,0.04)' }}>
          <div className="flex-1 h-2 rounded opacity-20" style={{ background: 'white' }} />
          <div className="w-4 h-4 rounded flex items-center justify-center" style={{ background: accent, opacity: 0.8 }}>
            <svg viewBox="0 0 10 10" className="w-2 h-2 fill-white"><path d="M1 5h8M5 1l4 4-4 4" stroke="white" strokeWidth="1.5" fill="none" strokeLinecap="round"/></svg>
          </div>
        </div>
      </div>
    </div>
  </BrowserShell>
);

/* ══════════════════════════════
   PASHUDHAN — AI Cattle ID
   ══════════════════════════════ */
export const PashudhanThumbnail = ({ accent }) => (
  <BrowserShell accent={accent} bg="rgba(0,0,0,0.04)">
    <div className="absolute inset-0 flex flex-col p-3 gap-2">
      {/* Upload zone */}
      <div
        className="rounded-xl border-2 border-dashed flex flex-col items-center justify-center gap-1 py-3"
        style={{ borderColor: `${accent}50`, background: `${accent}08` }}
      >
        {/* Cow silhouette SVG */}
        <svg viewBox="0 0 48 32" className="w-10 h-7" style={{ fill: accent, opacity: 0.7 }}>
          <ellipse cx="24" cy="18" rx="14" ry="9" />
          <ellipse cx="14" cy="12" rx="6" ry="5" />
          <rect x="10" y="26" width="3" height="6" rx="1.5" />
          <rect x="16" y="26" width="3" height="6" rx="1.5" />
          <rect x="29" y="26" width="3" height="6" rx="1.5" />
          <rect x="35" y="26" width="3" height="6" rx="1.5" />
          <ellipse cx="11" cy="10" rx="2.5" ry="3" />
          <ellipse cx="17" cy="10" rx="2.5" ry="3" />
          <circle cx="10" cy="12" r="1.2" fill="white" opacity="0.9" />
          <circle cx="16" cy="12" r="1.2" fill="white" opacity="0.9" />
        </svg>
        <div className="h-2 w-20 rounded opacity-40" style={{ background: accent }} />
      </div>
      {/* Result card */}
      <div className="rounded-xl p-2.5 flex gap-2 items-center" style={{ background: 'rgba(255,255,255,0.05)', border: `1px solid ${accent}25` }}>
        <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: `${accent}20` }}>
          <svg viewBox="0 0 20 20" className="w-5 h-5" style={{ fill: accent }}>
            <circle cx="10" cy="10" r="8" fillOpacity="0.3" />
            <path d="M6 10l3 3 5-5" stroke={accent} strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <div className="flex-1">
          <div className="h-2.5 w-24 rounded mb-1.5" style={{ background: accent, opacity: 0.8 }} />
          <div className="h-1.5 w-32 rounded opacity-30" style={{ background: 'white' }} />
        </div>
        <div className="text-xs font-bold px-2 py-1 rounded-md" style={{ background: `${accent}20`, color: accent }}>
          96%
        </div>
      </div>
      {/* Tags */}
      <div className="flex gap-1.5 flex-wrap">
        {['Breed', 'Origin', 'Traits', 'Info'].map(t => (
          <span key={t} className="text-[9px] px-2 py-0.5 rounded-full" style={{ background: `${accent}18`, color: accent, border: `1px solid ${accent}30` }}>
            {t}
          </span>
        ))}
      </div>
    </div>
  </BrowserShell>
);

/* ══════════════════════════════
   AIMATRIX — AI Tools Platform
   ══════════════════════════════ */
export const AIMatrixThumbnail = ({ accent }) => (
  <BrowserShell accent={accent}>
    <div className="absolute inset-0 p-3">
      {/* Grid of tool cards */}
      <div className="text-[8px] mb-2 opacity-50 font-mono" style={{ color: 'white' }}>AI Tools</div>
      <div className="grid grid-cols-2 gap-2 h-full">
        {[
          { icon: '✍️', label: 'Content Gen', glow: true },
          { icon: '🖼️', label: 'Image AI', glow: false },
          { icon: '💬', label: 'Chat Bot', glow: false },
          { icon: '🔍', label: 'Summarise', glow: false },
        ].map((tool, i) => (
          <div
            key={i}
            className="rounded-xl p-2.5 flex flex-col items-start gap-1.5"
            style={{
              background: tool.glow ? `${accent}20` : 'rgba(255,255,255,0.04)',
              border: `1px solid ${tool.glow ? accent + '50' : 'rgba(255,255,255,0.08)'}`,
              boxShadow: tool.glow ? `0 0 12px ${accent}30` : 'none',
            }}
          >
            <span style={{ fontSize: 18 }}>{tool.icon}</span>
            <div className="h-1.5 rounded w-10 opacity-50" style={{ background: tool.glow ? accent : 'white' }} />
            <div className="h-1 rounded w-14 opacity-25" style={{ background: 'white' }} />
          </div>
        ))}
      </div>
      {/* Neural dots */}
      <div className="absolute bottom-3 right-3 flex gap-1">
        {[0.9,0.5,0.3].map((o,i) => (
          <div key={i} className="w-1.5 h-1.5 rounded-full" style={{ background: accent, opacity: o }} />
        ))}
      </div>
    </div>
  </BrowserShell>
);

/* ══════════════════════════════
   CULTURAL HERITAGE AR
   ══════════════════════════════ */
export const CulturalARThumbnail = ({ accent }) => (
  <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
    {/* Layered AR scene */}
    <div className="absolute inset-0" style={{ background: `radial-gradient(ellipse at 50% 60%, ${accent}18 0%, transparent 70%)` }} />
    {/* Grid floor */}
    <svg className="absolute bottom-0 left-0 right-0" viewBox="0 0 200 80" preserveAspectRatio="xMidYMax meet">
      {[0,1,2,3,4].map(i => (
        <line key={`v${i}`} x1={40+i*30} y1="0" x2={100+i*10} y2="80" stroke={accent} strokeWidth="0.5" opacity="0.25" />
      ))}
      {[0,1,2,3].map(i => (
        <line key={`h${i}`} x1="0" y1={20+i*20} x2="200" y2={20+i*20} stroke={accent} strokeWidth="0.5" opacity="0.15" />
      ))}
    </svg>
    {/* Temple / monument silhouette */}
    <svg viewBox="0 0 120 90" className="relative z-10 w-32 h-24" style={{ filter: `drop-shadow(0 0 12px ${accent}60)` }}>
      {/* Base platform */}
      <rect x="10" y="75" width="100" height="8" rx="2" fill={accent} opacity="0.4" />
      <rect x="20" y="65" width="80" height="12" rx="2" fill={accent} opacity="0.35" />
      {/* Columns */}
      {[25,40,55,70,85].map(x => (
        <rect key={x} x={x} y="30" width="8" height="36" rx="2" fill={accent} opacity="0.5" />
      ))}
      {/* Architrave */}
      <rect x="18" y="24" width="84" height="8" rx="2" fill={accent} opacity="0.6" />
      {/* Triangular pediment */}
      <polygon points="18,24 60,4 102,24" fill={accent} opacity="0.5" />
      {/* Decorative top */}
      <polygon points="50,4 60,0 70,4" fill={accent} opacity="0.8" />
    </svg>
    {/* AR scan corner brackets */}
    {[
      { t: '8px', l: '8px', border: `border-t-2 border-l-2` },
      { t: '8px', r: '8px', border: `border-t-2 border-r-2` },
      { b: '8px', l: '8px', border: `border-b-2 border-l-2` },
      { b: '8px', r: '8px', border: `border-b-2 border-r-2` },
    ].map((pos, i) => (
      <div
        key={i}
        className={`absolute w-5 h-5 ${pos.border}`}
        style={{
          top: pos.t, bottom: pos.b, left: pos.l, right: pos.r,
          borderColor: accent, borderRadius: '2px', opacity: 0.7,
        }}
      />
    ))}
    {/* Floating label */}
    <div
      className="absolute top-3 left-1/2 -translate-x-1/2 text-[9px] font-mono px-2 py-0.5 rounded"
      style={{ background: `${accent}22`, color: accent, border: `1px solid ${accent}40` }}
    >
      AR ACTIVE
    </div>
  </div>
);

/* ── Map project id → component ── */
export const thumbnailMap = {
  1: NexusThumbnail,
  2: PashudhanThumbnail,
  3: AIMatrixThumbnail,
  4: CulturalARThumbnail,
};
