'use client';

import { ReactNode, HTMLAttributes } from 'react';
import { cn } from '../../lib/utils';

// ----------------------------------------------------------------------

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  className?: string;
  shadow?: 'hms-1' | 'hms-2' | 'hms-3' | 'hms-4' | false;
  padding?: boolean;
}

interface CardHeaderProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  className?: string;
}

interface CardTitleProps extends HTMLAttributes<HTMLHeadingElement> {
  children: ReactNode;
  className?: string;
}

interface CardContentProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  className?: string;
}

interface CardActionsProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  className?: string;
}

export function Card({ 
  children, 
  className, 
  shadow = 'hms-1',
  padding = true,
  ...props 
}: CardProps) {
  return (
    <div
      className={cn(
        'bg-white rounded-lg border border-grey-200',
        shadow && `shadow-${shadow}`,
        padding && 'p-6',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export function CardHeader({ children, className, ...props }: CardHeaderProps) {
  return (
    <div
      className={cn('mb-4 pb-4 border-b border-grey-200', className)}
      {...props}
    >
      {children}
    </div>
  );
}

export function CardTitle({ children, className, ...props }: CardTitleProps) {
  return (
    <h3
      className={cn('text-h5 text-grey-800 font-semibold', className)}
      {...props}
    >
      {children}
    </h3>
  );
}

export function CardContent({ children, className, ...props }: CardContentProps) {
  return (
    <div className={cn('', className)} {...props}>
      {children}
    </div>
  );
}

export function CardActions({ children, className, ...props }: CardActionsProps) {
  return (
    <div
      className={cn('mt-4 pt-4 border-t border-grey-200 flex items-center justify-end space-x-2', className)}
      {...props}
    >
      {children}
    </div>
  );
}