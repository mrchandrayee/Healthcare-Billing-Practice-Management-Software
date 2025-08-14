'use client';

import { ReactNode, HTMLAttributes } from 'react';
import { cn } from '../../lib/utils';
import { Card } from './card';
import { TrendingUp, TrendingDown } from 'lucide-react';

// ----------------------------------------------------------------------

type ColorVariant = 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info';
type TrendDirection = 'up' | 'down';

interface StatsCardProps extends HTMLAttributes<HTMLDivElement> {
  title: string;
  value: string | number;
  icon?: ReactNode;
  trend?: TrendDirection;
  trendValue?: string;
  color?: ColorVariant;
  className?: string;
}

export function StatsCard({
  title,
  value,
  icon,
  trend,
  trendValue,
  color = 'primary',
  className,
  ...props
}: StatsCardProps) {
  const colorClasses: Record<ColorVariant, { bg: string; text: string; icon: string }> = {
    primary: {
      bg: 'bg-primary-lighter',
      text: 'text-primary-dark',
      icon: 'text-primary-main',
    },
    secondary: {
      bg: 'bg-secondary-lighter',
      text: 'text-secondary-dark',
      icon: 'text-secondary-main',
    },
    success: {
      bg: 'bg-success-lighter',
      text: 'text-success-dark',
      icon: 'text-success-main',
    },
    warning: {
      bg: 'bg-warning-lighter',
      text: 'text-warning-dark',
      icon: 'text-warning-main',
    },
    error: {
      bg: 'bg-error-lighter',
      text: 'text-error-dark',
      icon: 'text-error-main',
    },
    info: {
      bg: 'bg-blue-100',
      text: 'text-blue-800',
      icon: 'text-blue-600',
    },
  };

  const colors = colorClasses[color] || colorClasses.primary;

  return (
    <Card className={cn('p-6', className)} {...props}>
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <p className="text-body2 text-grey-600 mb-1">{title}</p>
          <p className="text-h3 font-bold text-grey-800 mb-2">{value}</p>
          
          {trend && trendValue && (
            <div className="flex items-center space-x-1">
              {trend === 'up' ? (
                <TrendingUp className="w-4 h-4 text-success-main" />
              ) : (
                <TrendingDown className="w-4 h-4 text-error-main" />
              )}
              <span className={cn(
                'text-caption font-medium',
                trend === 'up' ? 'text-success-main' : 'text-error-main'
              )}>
                {trendValue}
              </span>
              <span className="text-caption text-grey-500">vs last month</span>
            </div>
          )}
        </div>
        
        {icon && (
          <div className={cn(
            'w-12 h-12 rounded-lg flex items-center justify-center',
            colors.bg
          )}>
            <div className={cn('w-6 h-6', colors.icon)}>
              {icon}
            </div>
          </div>
        )}
      </div>
    </Card>
  );
}