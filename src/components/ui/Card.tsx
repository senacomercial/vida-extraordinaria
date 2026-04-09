import React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';

const cardVariants = cva(
  'backdrop-blur-2xl bg-white/[0.03] border border-white/[0.06] rounded-premium transition-all duration-300',
  {
    variants: {
      variant: {
        default: 'hover:bg-white/[0.05] hover:border-white/[0.08]',
        interactive: 'cursor-pointer hover:scale-102 hover:shadow-glow hover:border-cyan-400/30',
        elevated: 'shadow-glass hover:shadow-glow',
      },
      padding: {
        sm: 'p-3',
        md: 'p-6',
        lg: 'p-8',
      },
    },
    defaultVariants: {
      variant: 'default',
      padding: 'md',
    },
  }
);

interface CardProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof cardVariants> {}

export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, variant, padding, ...props }, ref) => (
    <div
      className={cardVariants({ variant, padding, className })}
      ref={ref}
      {...props}
    />
  )
);

Card.displayName = 'Card';

// Card subcomponents
export const CardHeader = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div className={`flex justify-between items-start mb-4 ${className || ''}`} ref={ref} {...props} />
));
CardHeader.displayName = 'CardHeader';

export const CardTitle = React.forwardRef<
  HTMLHeadingElement,
  React.HTMLAttributes<HTMLHeadingElement>
>(({ className, ...props }, ref) => (
  <h3
    className={`text-xl font-bold text-gray-100 font-display ${className || ''}`}
    ref={ref}
    {...props}
  />
));
CardTitle.displayName = 'CardTitle';

export const CardDescription = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => (
  <p className={`text-sm text-gray-400 mt-1 ${className || ''}`} ref={ref} {...props} />
));
CardDescription.displayName = 'CardDescription';

export const CardContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div className={`${className || ''}`} ref={ref} {...props} />
));
CardContent.displayName = 'CardContent';
