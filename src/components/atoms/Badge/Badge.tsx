import React from 'react';
import styles from './Badge.module.scss';

export type BadgeVariant = 'discount' | 'recommended' | 'offer' | 'insurance' | 'default';

export interface BadgeProps {
  variant?: BadgeVariant;
  children: React.ReactNode;
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  variant = 'default',
  children,
  className = '',
}) => {
  const classNames = [styles.badge, styles[`badge--${variant}`], className]
    .filter(Boolean)
    .join(' ');

  return <span className={classNames}>{children}</span>;
};
