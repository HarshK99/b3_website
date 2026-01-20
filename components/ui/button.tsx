import { ButtonHTMLAttributes, ElementType, ComponentPropsWithoutRef } from 'react';
import { cn } from '@/lib/utils';

type ButtonProps<T extends ElementType = 'button'> = {
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  as?: T;
} & ComponentPropsWithoutRef<T>;

const Button = <T extends ElementType = 'button'>({
  className,
  variant = 'primary',
  size = 'md',
  as,
  ...props
}: ButtonProps<T>) => {
  const Component = as || 'button';

  const baseClasses = 'inline-flex items-center justify-center rounded-md font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50';

  const variantClasses = {
    primary: 'bg-accent text-background hover:bg-accent-hover focus:ring-accent',
    secondary: 'bg-surface-secondary text-foreground hover:bg-surface focus:ring-accent',
    outline: 'border border-border text-foreground hover:bg-surface-secondary focus:ring-accent',
  };

  const sizeClasses = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-base',
    lg: 'px-6 py-3 text-lg',
  };

  const combinedClassName = cn(baseClasses, variantClasses[variant], sizeClasses[size], className);

  return (
    <Component
      className={combinedClassName}
      {...props}
    />
  );
};

export { Button };