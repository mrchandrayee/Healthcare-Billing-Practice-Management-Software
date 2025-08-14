'use client';

import { ReactNode, ButtonHTMLAttributes } from 'react';
import { cn } from '../../lib/utils';
import { cva, VariantProps } from 'class-variance-authority';

// ----------------------------------------------------------------------

const buttonVariants = cva(
  'inline-flex items-center justify-center rounded-lg text-button font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed',
  {
    variants: {
      variant: {
        primary: 'bg-primary-main text-white hover:bg-primary-dark focus:ring-primary-main shadow-hms-1 hover:shadow-hms-2',
        secondary: 'bg-secondary-main text-white hover:bg-secondary-dark focus:ring-secondary-main shadow-hms-1 hover:shadow-hms-2',
        success: 'bg-success-main text-white hover:bg-success-dark focus:ring-success-main shadow-hms-1 hover:shadow-hms-2',
        warning: 'bg-warning-main text-warning-contrastText hover:bg-warning-dark focus:ring-warning-main shadow-hms-1 hover:shadow-hms-2',
        error: 'bg-error-main text-white hover:bg-error-dark focus:ring-error-main shadow-hms-1 hover:shadow-hms-2',
        outlined: 'border-2 border-primary-main text-primary-main hover:bg-primary-lighter focus:ring-primary-main',
        text: 'text-primary-main hover:bg-primary-lighter focus:ring-primary-main',
        ghost: 'text-grey-700 hover:bg-grey-100 focus:ring-grey-500',
      },
      size: {
        sm: 'px-3 py-1.5 text-sm',
        md: 'px-4 py-2',
        lg: 'px-6 py-3 text-base',
        xl: 'px-8 py-4 text-lg',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  }
);

// ----------------------------------------------------------------------

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {
  children: ReactNode;
  loading?: boolean;
  startIcon?: ReactNode;
  endIcon?: ReactNode;
}

interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {
  children: ReactNode;
}

export function Button({ 
  className, 
  variant, 
  size, 
  children, 
  loading = false,
  startIcon,
  endIcon,
  ...props 
}: ButtonProps) {
  return (
    <button
      className={cn(buttonVariants({ variant, size, className }))}
      disabled={loading || props.disabled}
      {...props}
    >
      {loading && (
        <svg className="animate-spin -ml-1 mr-2 h-4 w-4" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
      )}
      {startIcon && !loading && (
        <span className="mr-2">{startIcon}</span>
      )}
      {children}
      {endIcon && (
        <span className="ml-2">{endIcon}</span>
      )}
    </button>
  );
}

export function IconButton({ 
  className, 
  variant = 'ghost', 
  size = 'md', 
  children, 
  ...props 
}: IconButtonProps) {
  const iconSizes = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-12 h-12',
  };

  return (
    <button
      className={cn(
        buttonVariants({ variant, className }),
        iconSizes[size as keyof typeof iconSizes],
        'p-0'
      )}
      {...props}
    >
      {children}
    </button>
  );
}