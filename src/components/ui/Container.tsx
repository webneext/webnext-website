import type { ElementType, ReactNode } from 'react'
import { cn } from '@/lib/cn'

interface ContainerProps {
  as?: ElementType
  className?: string
  children: ReactNode
}

/** Page-width wrapper: 1240px max, fluid gutters. */
export function Container({ as: Tag = 'div', className, children }: ContainerProps) {
  return <Tag className={cn('mx-auto w-full max-w-[1240px] px-5 sm:px-8 lg:px-10', className)}>{children}</Tag>
}

interface SectionProps {
  id?: string
  labelledBy?: string
  className?: string
  children: ReactNode
  /** Vertical rhythm: 'lg' for major sections, 'md' for supporting ones. */
  space?: 'md' | 'lg'
}

export function Section({ id, labelledBy, className, children, space = 'lg' }: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cn(space === 'lg' ? 'py-24 sm:py-32 lg:py-40' : 'py-16 sm:py-20 lg:py-24', 'scroll-mt-20', className)}
    >
      {children}
    </section>
  )
}
