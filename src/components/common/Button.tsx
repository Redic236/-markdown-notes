import type { ButtonHTMLAttributes } from 'react';

type Variant = 'primary' | 'secondary' | 'ghost';

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
}

export function Button({ variant = 'primary', className = '', ...rest }: Props) {
  const base = 'inline-flex items-center justify-center rounded-md text-xs font-medium transition-colors disabled:opacity-40 disabled:cursor-not-allowed px-3 py-1.5';

  const variants: Record<Variant, string> = {
    primary: 'bg-[var(--accent)] text-white hover:bg-[var(--accent-hover)]',
    secondary: 'bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:bg-[var(--bg-hover)]',
    ghost: 'text-[var(--text-tertiary)] hover:text-[var(--text-secondary)] hover:bg-[var(--bg-hover)]',
  };

  return (
    <button
      className={`${base} ${variants[variant]} ${className}`}
      {...rest}
    />
  );
}
