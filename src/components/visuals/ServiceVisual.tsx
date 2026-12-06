import type { ServiceSlug } from '@/data/services'

/**
 * One original illustration per service, drawn in SVG with the site palette.
 * Each uses a different visual idea so the five never read as one repeated card:
 *  - web: a page assembled from layout blocks
 *  - design: a wireframe resolving into a styled component, with a colour/type scale
 *  - software: a data flow between systems
 *  - automation: a manual task chain collapsing into one automated step
 *  - saas: stacked layers (accounts, billing, product, infrastructure)
 */

const V = 'var(--color-violet)'
const VS = 'var(--color-violet-soft)'
const S = 'var(--color-sky)'
const L = 'rgb(83 62 53 / 0.18)'
const F = 'var(--color-ink-900)'
const F2 = 'var(--color-ink-800)'
const T = '#332B29'
const M = 'var(--color-subtle)'

function Frame({ children, label }: { children: React.ReactNode; label: string }) {
  return (
    <svg viewBox="0 0 480 360" role="img" aria-label={label} className="h-full w-full" fill="none">
      <rect width="480" height="360" fill="var(--color-ink-950)" />
      <g opacity="0.5">
        {Array.from({ length: 11 }).map((_, i) => (
          <path key={`v${i}`} d={`M${i * 48} 0V360`} stroke="rgb(83 62 53 / 0.055)" />
        ))}
        {Array.from({ length: 8 }).map((_, i) => (
          <path key={`h${i}`} d={`M0 ${i * 48}H480`} stroke="rgb(83 62 53 / 0.055)" />
        ))}
      </g>
      {children}
    </svg>
  )
}

function Web() {
  return (
    <Frame label="A web page assembled from header, hero, content and footer blocks, with a speed indicator.">
      <rect x="70" y="50" width="340" height="260" rx="6" fill={F} stroke={L} />
      <path d="M70 80h340" stroke={L} />
      <circle cx="88" cy="65" r="3.5" fill={M} />
      <rect x="104" y="59" width="150" height="12" rx="6" fill={F2} />
      {/* header */}
      <rect x="90" y="96" width="60" height="8" rx="2" fill={T} />
      <rect x="290" y="97" width="28" height="6" rx="2" fill={M} />
      <rect x="326" y="97" width="28" height="6" rx="2" fill={M} />
      <rect x="362" y="92" width="34" height="16" rx="8" fill={T} />
      {/* hero block */}
      <rect x="90" y="124" width="140" height="14" rx="2" fill={T} />
      <rect x="90" y="146" width="104" height="14" rx="2" fill={T} />
      <rect x="90" y="172" width="130" height="6" rx="2" fill={M} />
      <rect x="90" y="184" width="110" height="6" rx="2" fill={M} />
      <rect x="90" y="202" width="52" height="18" rx="9" fill={V} />
      <rect x="260" y="124" width="136" height="96" rx="4" fill={F2} stroke={S} strokeDasharray="4 4" />
      <path d="M278 200l24-30 18 20 14-14 34 24" stroke={S} strokeWidth="1.5" strokeLinejoin="round" />
      {/* content blocks */}
      {[90, 180, 270].map((x) => (
        <g key={x}>
          <rect x={x} y="240" width="76" height="50" rx="3" fill={F2} />
          <rect x={x + 8} y="250" width="40" height="5" rx="2" fill={T} opacity="0.85" />
          <rect x={x + 8} y="262" width="56" height="4" rx="2" fill={M} />
          <rect x={x + 8} y="271" width="44" height="4" rx="2" fill={M} />
        </g>
      ))}
      {/* speed gauge */}
      <path d="M392 330a24 24 0 0148 0" stroke={L} strokeWidth="5" strokeLinecap="round" />
      <path d="M392 330a24 24 0 0138-19" stroke={S} strokeWidth="5" strokeLinecap="round" />
      <text x="416" y="344" textAnchor="middle" fontSize="9" fill={M}>fast</text>
    </Frame>
  )
}

function Design() {
  return (
    <Frame label="A rough wireframe of a button and card on the left becoming a finished styled component on the right, with a colour and type scale below.">
      {/* wireframe */}
      <g stroke={S} strokeDasharray="4 4" strokeOpacity="0.8">
        <rect x="50" y="60" width="150" height="130" rx="3" />
        <path d="M50 110h150M70 130h80M70 146h110M70 162h60" />
        <rect x="70" y="72" width="40" height="22" rx="2" />
      </g>
      <path d="M215 125h50m-10-8l10 8-10 8" stroke={VS} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      {/* finished component */}
      <rect x="280" y="60" width="160" height="130" rx="8" fill={F} stroke={L} />
      <rect x="296" y="76" width="44" height="22" rx="4" fill={V} opacity="0.25" />
      <rect x="302" y="84" width="32" height="6" rx="3" fill={VS} />
      <rect x="296" y="112" width="90" height="8" rx="2" fill={T} />
      <rect x="296" y="128" width="124" height="5" rx="2" fill={M} />
      <rect x="296" y="139" width="108" height="5" rx="2" fill={M} />
      <rect x="296" y="158" width="64" height="20" rx="10" fill={T} />
      {/* scales */}
      <g>
        {['#B77E70', '#D9B6A9', '#FFFFFF', '#9A8C84', '#DED1C8', '#F0EAE4'].map((c, i) => (
          <rect key={c} x={50 + i * 44} y="232" width="38" height="38" rx="4" fill={c} stroke={L} />
        ))}
        <text x="50" y="296" fontSize="30" fontWeight="600" fill={T} letterSpacing="-1.2">Aa</text>
        <text x="104" y="296" fontSize="20" fontWeight="500" fill={T} letterSpacing="-0.6">Aa</text>
        <text x="146" y="296" fontSize="14" fontWeight="400" fill={M}>Aa</text>
        <text x="176" y="296" fontSize="10" fontWeight="400" fill={M}>Aa</text>
      </g>
      {/* spacing scale */}
      <g fill={VS}>
        {[4, 8, 12, 16, 24, 32].map((h, i) => (
          <rect key={h} x={330 + i * 20} y={270 - h} width="10" height={h} rx="1.5" opacity={0.45 + i * 0.1} />
        ))}
      </g>
      <text x="330" y="296" fontSize="9" fill={M}>spacing scale</text>
    </Frame>
  )
}

function Software() {
  const node = (x: number, y: number, w: number, label: string, accent: string) => (
    <g>
      <rect x={x} y={y} width={w} height="46" rx="5" fill={F} stroke={L} />
      <rect x={x} y={y} width="3" height="46" rx="1.5" fill={accent} />
      <text x={x + 16} y={y + 28} fontSize="13" fontWeight="500" fill={T}>
        {label}
      </text>
    </g>
  )
  return (
    <Frame label="Data flowing between a customer app, an API, a database and an accounting system.">
      {node(50, 70, 120, 'Customer app', S)}
      {node(50, 244, 120, 'Staff dashboard', S)}
      {node(210, 157, 90, 'API', V)}
      {node(340, 70, 100, 'Database', VS)}
      {node(340, 244, 100, 'Accounting', VS)}
      <g stroke={VS} strokeWidth="1.4" strokeLinecap="round">
        <path d="M170 93c20 0 20 87 40 87" />
        <path d="M170 267c20 0 20-87 40-87" />
        <path d="M300 180c20 0 20-87 40-87" />
        <path d="M300 180c20 0 20 87 40 87" />
      </g>
      <g fill={S}>
        <circle cx="190" cy="136" r="3.5" />
        <circle cx="190" cy="224" r="3.5" />
        <circle cx="320" cy="136" r="3.5" />
        <circle cx="320" cy="224" r="3.5" />
      </g>
      <text x="210" y="226" fontSize="10" fill={M}>typed, tested, documented</text>
    </Frame>
  )
}

function Automation() {
  return (
    <Frame label="Four manual steps on the left collapse into a single automated step with a human approval check.">
      <g>
        {['Receive email', 'Copy details', 'Update sheet', 'Notify team'].map((t, i) => (
          <g key={t}>
            <rect x="48" y={56 + i * 62} width="140" height="42" rx="5" fill={F} stroke={L} strokeDasharray="4 4" />
            <text x="62" y={82 + i * 62} fontSize="12" fill={M}>{t}</text>
            {i < 3 && <path d={`M118 ${98 + i * 62}v20`} stroke={L} />}
          </g>
        ))}
      </g>
      <path d="M200 180h70m-10-8l10 8-10 8" stroke={VS} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="286" y="124" width="150" height="112" rx="8" fill={F} stroke={V} />
      <text x="304" y="152" fontSize="13" fontWeight="600" fill={T}>Automated</text>
      <rect x="304" y="164" width="114" height="6" rx="3" fill={F2} />
      <rect x="304" y="164" width="114" height="6" rx="3" fill={S} opacity="0.9" />
      <rect x="304" y="182" width="84" height="6" rx="3" fill={F2} />
      <rect x="304" y="182" width="84" height="6" rx="3" fill={S} opacity="0.55" />
      <circle cx="312" cy="212" r="8" stroke={VS} strokeWidth="1.5" />
      <path d="M308 212l3 3 5-6" stroke={VS} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <text x="328" y="216" fontSize="11" fill={M}>Human approves</text>
      <text x="286" y="262" fontSize="10" fill={M}>every run is logged</text>
    </Frame>
  )
}

function Saas() {
  const layer = (y: number, label: string, accent: string, w: number) => (
    <g>
      <path d={`M${240 - w} ${y}l${w} -34l${w} 34l-${w} 34z`} fill={F} stroke={L} />
      <path d={`M${240 - w} ${y}v14l${w} 34v-14z`} fill={F2} stroke={L} />
      <path d={`M240 ${y + 34}v14l${w} -34v-14z`} fill="var(--color-ink-950)" stroke={L} />
      <rect x={240 - 36} y={y - 4} width="72" height="6" rx="3" fill={accent} opacity="0.9" transform="skewX(0)" />
      <text x={240 + w + 18} y={y + 18} fontSize="12" fill={T}>{label}</text>
    </g>
  )
  return (
    <Frame label="Four stacked layers of a subscription product: product features, billing, accounts and infrastructure.">
      {layer(88, 'Your product', V, 92)}
      {layer(150, 'Billing', S, 92)}
      {layer(212, 'Accounts and roles', VS, 92)}
      {layer(274, 'Infrastructure', M, 92)}
    </Frame>
  )
}

const map: Record<ServiceSlug, () => React.JSX.Element> = {
  'web-development': Web,
  'ui-ux-design': Design,
  'custom-software-development': Software,
  'ai-automation': Automation,
  'saas-development': Saas,
}

export function ServiceVisual({ slug }: { slug: ServiceSlug }) {
  const Visual = map[slug]
  return <Visual />
}
