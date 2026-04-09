import React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';

const buttonVariants = cva(
  'inline-flex items-center justify-center font-semibold rounded-premium ' +
  'active:scale-95 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed ' +
  'focus-ring',
  {
    variants: {
      variant: {
        primary:
          'bg-cyan-400 text-dark-950 hover:bg-cyan-500 shadow-glow hover:shadow-glow',
        secondary:
          'bg-indigo-600 text-white hover:bg-indigo-700 shadow-glow-indigo',
        ghost:
          'text-gray-100 hover:bg-white/[0.05]',
        outline:
          'border border-white/[0.2] text-gray-100 hover:border-white/[0.3] hover:bg-white/[0.03]',
        danger:
          'bg-red-500/20 text-red-400 hover:bg-red-500/30 border border-red-500/30',
      },
      size: {
        sm: 'px-4 py-2 text-sm',
        md: 'px-6 py-3 text-base',
        lg: 'px-8 py-4 text-lg',
      },
      fullWidth: {
        true: 'w-full',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  }
);

interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  children: React.ReactNode;
  loading?: boolean;
  icon?: React.ReactNode;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, fullWidth, loading, icon, children, ...props }, ref) => (
    <button
      className={buttonVariants({ variant, size, fullWidth, className })}
      disabled={loading || props.disabled}
      ref={ref}
      {...props}
    >
      {loading ? (
        <>
          <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin mr-2" />
          Carregando...
        </>
      ) : (
        <>
          {icon && <span className="mr-2">{icon}</span>}
          {children}
        </>
      )}
    </button>
  )
);

Button.displayName = 'Button';
