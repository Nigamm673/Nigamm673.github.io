/* Architecture of the Insurance Premium Prediction app, drawn as SVG
   so it stays sharp at every size and follows the light/dark theme. */

const boxes = [
  { x: 10, label: 'Frontend', sub: 'Custom web UI', note: 'collects user input' },
  { x: 230, label: 'FastAPI', sub: 'Python backend', note: 'validates + serves' },
  { x: 450, label: 'Model', sub: 'Random Forest', note: 'Scikit-learn pipeline' },
]

export function ArchitectureDiagram({ compact = false, className = '' }: { compact?: boolean; className?: string }) {
  return (
    <figure className={className}>
      <svg viewBox="0 0 620 200" className="h-auto w-full" role="img" aria-labelledby="arch-title arch-desc">
        <title id="arch-title">Application architecture</title>
        <desc id="arch-desc">
          The frontend sends the user's input to the FastAPI backend as a request. FastAPI validates it and passes it to the
          Random Forest model, which predicts a premium category. FastAPI sends the category back to the frontend to display.
        </desc>
        <defs>
          <marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0,0 L10,5 L0,10 z" fill="var(--clay)" />
          </marker>
        </defs>

        {boxes.map((b, i) => (
          <g key={b.label}>
            <rect x={b.x} y={50} width={160} height={92} rx={16}
              fill={i === 2 ? 'var(--sage-wash)' : 'var(--bg)'} stroke={i === 2 ? 'var(--sage)' : 'var(--line)'} strokeWidth={1.5} />
            <text x={b.x + 80} y={88} textAnchor="middle" fill="var(--ink)" style={{ font: '500 21px var(--font-display)' }}>{b.label}</text>
            <text x={b.x + 80} y={112} textAnchor="middle" fill="var(--ink-muted)" style={{ font: '13px var(--font-mono)' }}>{b.sub}</text>
            {!compact && (
              <text x={b.x + 80} y={168} textAnchor="middle" fill="var(--ink-faint)" style={{ font: 'italic 13px var(--font-sans)' }}>{b.note}</text>
            )}
          </g>
        ))}

        {/* Request (top arrows) */}
        {[170, 390].map((x, i) => (
          <g key={`req-${x}`}>
            <path d={`M${x + 4} 78 H${x + 56}`} stroke="var(--clay)" strokeWidth={1.6} markerEnd="url(#arrow)" className="arch-flow" />
            <text x={x + 30} y={66} textAnchor="middle" fill="var(--ink-faint)" style={{ font: '12px var(--font-mono)' }}>{i === 0 ? 'request' : 'input'}</text>
          </g>
        ))}
        {/* Response (bottom arrows) */}
        {[170, 390].map((x, i) => (
          <g key={`res-${x}`}>
            <path d={`M${x + 56} 116 H${x + 4}`} stroke="var(--sage-ink)" strokeWidth={1.6} strokeDasharray="4 4" markerEnd="url(#arrow-back)" className="arch-flow-back" />
            <text x={x + 30} y={136} textAnchor="middle" fill="var(--ink-faint)" style={{ font: '12px var(--font-mono)' }}>{i === 0 ? 'category' : 'predict'}</text>
          </g>
        ))}
        <defs>
          <marker id="arrow-back" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0,0 L10,5 L0,10 z" fill="var(--sage-ink)" />
          </marker>
        </defs>

        <text x={10} y={24} fill="var(--ink-faint)" style={{ font: '11px var(--font-mono)', letterSpacing: '0.12em' }}>FIG. 2: HOW A PREDICTION FLOWS</text>
      </svg>
      <style>{`
        @media (prefers-reduced-motion: no-preference) {
          .arch-flow { stroke-dasharray: 6 5; animation: archflow 1.6s linear infinite; }
          .arch-flow-back { animation: archflow 1.6s linear infinite reverse; }
          @keyframes archflow { to { stroke-dashoffset: -22; } }
        }
      `}</style>
    </figure>
  )
}
