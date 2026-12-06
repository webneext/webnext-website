import { ArrowRight } from 'lucide-react'
import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { Link, type LinkProps } from 'react-router-dom'
import { cn } from '@/lib/cn'

type Variant = 'primary' | 'secondary' | 'quiet'
type Size = 'md' | 'lg'

const base =
  'group inline-flex items-center justify-center gap-2 rounded-full font-medium tracking-tight whitespace-nowrap transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-60'

const variants: Record<Variant, string> = {
  primary: 'bg-violet text-white hover:bg-rose-dark active:bg-rose-dark',
  secondary: 'border border-line-strong text-text hover:border-violet hover:bg-rose-light/30',
  quiet: 'text-text hover:text-violet',
}

const sizes: Record<Size, string> = {
  md: 'h-10 px-5 text-sm',
  lg: 'h-12 px-7 text-[0.95rem]',
}

interface CommonProps {
  variant?: Variant
  size?: Size
  /** Show the trailing arrow. Off by default; used on the few actions that move the visitor onward. */
  arrow?: boolean
  className?: string
  children: ReactNode
}

function classes({ variant = 'primary', size = 'md', className }: Pick<CommonProps, 'variant' | 'size' | 'className'>) {
  return cn(base, variants[variant], sizes[size], className)
}

const Arrow = () => (
  <ArrowRight aria-hidden className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
)

export function ButtonLink({
  variant,
  size,
  arrow,
  className,
  children,
  ...rest
}: CommonProps & Omit<LinkProps, 'className' | 'children'>) {
  return (
    <Link className={classes({ variant, size, className })} {...rest}>
      {children}
      {arrow && <Arrow />}
    </Link>
  )
}

export function Button({
  variant,
  size,
  arrow,
  className,
  children,
  type = 'button',
  ...rest
}: CommonProps & Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'className' | 'children'>) {
  return (
    <button type={type} className={classes({ variant, size, className })} {...rest}>
      {children}
      {arrow && <Arrow />}
    </button>
  )
}

/** Text link with an underline that draws in. Used inside prose and cards. */
export function TextLink({ className, children, ...rest }: Omit<LinkProps, 'className'> & { className?: string }) {
  return (
    <Link
      className={cn(
        'group inline-flex items-center gap-1.5 text-sm font-medium text-text underline decoration-line-strong underline-offset-[6px] transition-colors hover:decoration-violet hover:text-violet',
        className,
      )}
      {...rest}
    >
      {children}
    </Link>
  )
}
