import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

interface SectionHeadingProps {
  id: string
  title: ReactNode
  children?: ReactNode
  className?: string
  as?: 'h1' | 'h2'
  size?: 'display-1' | 'display-2' | 'display-3'
}

/** Heading with an optional supporting paragraph. Always left-aligned. */
export function SectionHeading({ id, title, children, className, as: Tag = 'h2', size = 'display-2' }: SectionHeadingProps) {
  return (
    <div className={cn('max-w-3xl', className)}>
      <Tag id={id} className={cn(size, 'text-balance')}>
        {title}
      </Tag>
      {children && <p className="lead mt-6">{children}</p>}
    </div>
  )
}
