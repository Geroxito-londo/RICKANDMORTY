import type { ButtonHTMLAttributes } from 'react'

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'solid' | 'soft' | 'ghost'
  fullWidth?: boolean
}

const variants = {
  solid: 'bg-app-accent text-slate-950 hover:opacity-90',
  soft: 'bg-app-accent-soft text-app-text hover:border-app-accent',
  ghost: 'bg-transparent text-app-text hover:bg-app-accent-soft',
}

export function Button({
  className = '',
  fullWidth = false,
  variant = 'solid',
  ...props
}: ButtonProps) {
  return (
    <button
      className={[
        'focus-ring inline-flex items-center justify-center rounded-full border',
        'border-app-border px-4 py-2.5 text-sm font-semibold',
        'transition-transform duration-200 hover:-translate-y-0.5',
        fullWidth ? 'w-full' : '',
        variants[variant],
        className,
      ].join(' ')}
      {...props}
    />
  )
}
