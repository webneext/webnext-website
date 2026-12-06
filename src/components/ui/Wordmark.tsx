import { Link } from 'react-router-dom'
import { cn } from '@/lib/cn'

export function WordmarkMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden className={cn('size-7', className)} fill="none">
      <path d="M10 20l9 26 13-21 13 21 9-26" stroke="currentColor" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="54" cy="12" r="5" fill="var(--color-violet)" />
    </svg>
  )
}

export function Wordmark({ className, asLink = true }: { className?: string; asLink?: boolean }) {
  const inner = (
    <>
      <WordmarkMark />
      <span className="text-[1.2rem] font-semibold tracking-[-0.045em]">Webnext</span>
    </>
  )
  const shared = cn('inline-flex items-center gap-2.5 text-text', className)
  return asLink ? (
    <Link to="/" aria-label="Webnext, home" className={shared}>
      {inner}
    </Link>
  ) : (
    <span className={shared}>{inner}</span>
  )
}
