import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { Link, type LinkProps } from 'react-router-dom';

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger' | 'inverse';
type Size = 'sm' | 'md' | 'lg';

const variants: Record<Variant, string> = {
  primary: 'bg-ink text-white hover:bg-charcoal disabled:bg-g200 disabled:text-g500',
  secondary: 'bg-white text-ink ring-1 ring-inset ring-g300 hover:bg-g50 hover:ring-g400 disabled:text-g400 disabled:ring-g200',
  ghost: 'text-ink hover:bg-g100 disabled:text-g400',
  danger: 'text-bad hover:bg-g100 disabled:text-g400',
  inverse: 'bg-white text-ink hover:bg-g100',
};
const sizes: Record<Size, string> = {
  sm: 'h-9 px-3.5 text-sm gap-1.5',
  md: 'h-11 px-5 text-[15px] gap-2',
  lg: 'h-13 px-6 text-base gap-2',
};

interface Look {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
}

const look = ({ variant = 'primary', size = 'md', className = '' }: Omit<Look, 'children'>) =>
  `inline-flex shrink-0 items-center justify-center rounded-control font-medium whitespace-nowrap transition-colors duration-150 ${variants[variant]} ${sizes[size]} ${className}`;

export function Button({ variant, size, className, type = 'button', ...rest }: Look & ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button type={type} className={look({ variant, size, className })} {...rest} />;
}

export function ButtonLink({ variant, size, className, ...rest }: Look & LinkProps) {
  return <Link className={look({ variant, size, className })} {...rest} />;
}
