import React from 'react';
import Image from 'next/image';
import { Text, Icon } from '@/components/atoms';
import styles from './Sidebar.module.scss';

export interface CategoryFeature {
  icon: 'users' | 'luggage' | 'snowflake' | 'cog';
  label: string;
  hasInfo?: boolean;
}

export interface SidebarProps {
  categoryName: string;
  categoryImage?: string;
  features: CategoryFeature[];
  resultsCount?: number;
  className?: string;
}

const featureIcons = {
  users: 'users',
  luggage: 'luggage',
  snowflake: 'snowflake',
  cog: 'cog',
} as const;

export const Sidebar: React.FC<SidebarProps> = ({
  categoryName,
  categoryImage,
  features,
  resultsCount,
  className = '',
}) => {
  const classNames = [styles.sidebar, className].filter(Boolean).join(' ');

  return (
    <aside className={classNames} aria-label="Category filter">
      <div className={styles.sidebar__header}>
        <span className={styles.sidebar__title}>{categoryName}</span>
        {resultsCount !== undefined && (
          <span className={styles.sidebar__resultsCount}>
            ({resultsCount}) Resultados
          </span>
        )}
      </div>

      <div className={styles.sidebar__card}>
        {categoryImage && (
          <div className={styles.sidebar__imageWrapper}>
            <Image
              src={categoryImage}
              alt={`Categoría ${categoryName}`}
              width={200}
              height={120}
              className={styles.sidebar__image}
              priority
            />
          </div>
        )}

        <ul className={styles.sidebar__features} role="list">
          {features.map((feature, index) => (
            <li key={index} className={styles.sidebar__feature}>
              <Icon name={featureIcons[feature.icon]} size="md" color="#606A82" />
              <span className={styles.sidebar__featureText}>{feature.label}</span>
              {feature.hasInfo && (
                <img src="/images/icons/info-circle.svg" alt="Más información" className={styles.sidebar__infoIcon} />
              )}
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
};
