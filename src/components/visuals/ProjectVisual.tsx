import type { ProjectVisualKey } from '@/data/projects'

/**
 * Schematic illustrations that represent the KIND of each project.
 * They are not screenshots and carry no invented UI copy or data.
 * When a project has real screenshots, the case study shows those instead.
 */

const V = 'var(--color-violet)'
const VS = 'var(--color-violet-soft)'
const S = 'var(--color-sky)'
const L = 'rgb(83 62 53 / 0.18)'
const F = 'var(--color-ink-900)'
const F2 = 'var(--color-ink-800)'
const M = 'var(--color-subtle)'

function Canvas({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 640 400" role="img" aria-label={label} className="h-full w-full" fill="none" preserveAspectRatio="xMidYMid slice">
      <rect width="640" height="400" fill="var(--color-ink-900)" />
      {Array.from({ length: 14 }).map((_, i) => (
        <path key={`v${i}`} d={`M${i * 48} 0V400`} stroke="rgb(83 62 53 / 0.05)" />
      ))}
      {Array.from({ length: 9 }).map((_, i) => (
        <path key={`h${i}`} d={`M0 ${i * 48}H640`} stroke="rgb(83 62 53 / 0.05)" />
      ))}
      {children}
    </svg>
  )
}

function Booking() {
  return (
    <Canvas label="Schematic of a booking platform: a calendar grid with appointment blocks and a staff column.">
      <rect x="90" y="60" width="460" height="280" rx="8" fill="var(--color-ink-950)" stroke={L} />
      <path d="M90 100h460M190 100v240" stroke={L} />
      {[0, 1, 2, 3, 4].map((i) => (
        <rect key={i} x="106" y={118 + i * 44} width="64" height="8" rx="3" fill={F2} />
      ))}
      {['Mon', 'Tue', 'Wed', 'Thu'].map((d, i) => (
        <text key={d} x={237 + i * 78} y="86" fontSize="12" fill={M} textAnchor="middle">{d}</text>
      ))}
      <rect x="204" y="116" width="66" height="56" rx="4" fill={V} opacity="0.85" />
      <rect x="282" y="160" width="66" height="76" rx="4" fill={S} opacity="0.75" />
      <rect x="360" y="116" width="66" height="36" rx="4" fill={VS} opacity="0.7" />
      <rect x="438" y="204" width="66" height="76" rx="4" fill={V} opacity="0.55" />
      <rect x="360" y="248" width="66" height="56" rx="4" fill={S} opacity="0.5" />
    </Canvas>
  )
}

function Api() {
  return (
    <Canvas label="Schematic of a backend API: requests passing through authentication and services to a database.">
      <rect x="60" y="150" width="90" height="100" rx="6" fill={F} stroke={L} />
      <text x="105" y="205" fontSize="13" fill="#332B29" textAnchor="middle">Clients</text>
      <rect x="220" y="110" width="130" height="180" rx="6" fill={F} stroke={V} />
      <text x="285" y="140" fontSize="12" fill={VS} textAnchor="middle">API</text>
      {['Auth', 'Validation', 'Services'].map((t, i) => (
        <g key={t}>
          <rect x="236" y={156 + i * 40} width="98" height="28" rx="4" fill={F2} />
          <text x="285" y={174 + i * 40} fontSize="11" fill="#332B29" textAnchor="middle">{t}</text>
        </g>
      ))}
      <path d="M150 200h70M350 200h70" stroke={S} strokeWidth="1.5" strokeDasharray="5 5" />
      <ellipse cx="500" cy="165" rx="60" ry="16" fill={F} stroke={L} />
      <path d="M440 165v70c0 9 27 16 60 16s60-7 60-16v-70" fill={F} stroke={L} />
      <ellipse cx="500" cy="200" rx="60" ry="16" stroke={L} />
      <text x="500" y="285" fontSize="12" fill={M} textAnchor="middle">Database</text>
    </Canvas>
  )
}

function Commerce() {
  return (
    <Canvas label="Schematic of an e-commerce backend: catalogue, cart, orders and payments connected around a central service.">
      <rect x="250" y="160" width="140" height="80" rx="8" fill={F} stroke={V} />
      <text x="320" y="206" fontSize="14" fill="#332B29" textAnchor="middle">Core service</text>
      {[
        [80, 70, 'Catalogue'],
        [440, 70, 'Cart'],
        [80, 270, 'Orders'],
        [440, 270, 'Payments'],
      ].map(([x, y, t]) => (
        <g key={String(t)}>
          <rect x={Number(x)} y={Number(y)} width="120" height="60" rx="6" fill={F} stroke={L} />
          <text x={Number(x) + 60} y={Number(y) + 35} fontSize="12" fill="#332B29" textAnchor="middle">{String(t)}</text>
        </g>
      ))}
      <g stroke={S} strokeWidth="1.4" strokeDasharray="5 5">
        <path d="M200 100c40 0 50 60 50 90" />
        <path d="M440 100c-40 0-50 60-50 90" />
        <path d="M200 300c40 0 50-60 50-90" />
        <path d="M440 300c-40 0-50-60-50-90" />
      </g>
    </Canvas>
  )
}

function Toolkit() {
  return (
    <Canvas label="Schematic of a TypeScript toolkit: small composable modules snapping into an application.">
      {[
        [120, 90, V],
        [250, 90, S],
        [380, 90, VS],
        [185, 190, S],
        [315, 190, V],
      ].map(([x, y, c], i) => (
        <g key={i}>
          <rect x={Number(x)} y={Number(y)} width="110" height="80" rx="6" fill={F} stroke={L} />
          <rect x={Number(x)} y={Number(y)} width="110" height="6" rx="3" fill={String(c)} />
          <rect x={Number(x) + 14} y={Number(y) + 26} width="60" height="6" rx="3" fill="#332B29" opacity="0.85" />
          <rect x={Number(x) + 14} y={Number(y) + 40} width="82" height="5" rx="2.5" fill={M} />
          <rect x={Number(x) + 14} y={Number(y) + 52} width="46" height="5" rx="2.5" fill={M} />
        </g>
      ))}
      <rect x="120" y="296" width="370" height="46" rx="6" fill="var(--color-ink-950)" stroke={L} />
      <text x="138" y="324" fontSize="13" fill={VS} fontFamily="ui-monospace, monospace">TypeScript</text>
    </Canvas>
  )
}

const map: Record<ProjectVisualKey, () => React.JSX.Element> = {
  booking: Booking,
  api: Api,
  commerce: Commerce,
  toolkit: Toolkit,
}

export function ProjectVisual({ kind }: { kind: ProjectVisualKey }) {
  const Visual = map[kind]
  return <Visual />
}
