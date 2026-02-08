import React from 'react';
import { CarCard } from '@/components/organisms/CarCard';
import type { CarCardProps } from '@/components/organisms/CarCard';
import { Text } from '@/components/atoms';
import styles from './CarList.module.scss';

export interface CarListProps {
  cars: CarCardProps[];
  title?: string;
  resultsCount?: number;
  priceInfo?: string;
  priceAmount?: string;
  pricePeriod?: string;
  showHeader?: boolean;
  className?: string;
  onReserve?: (carId: string, insuranceType: string) => void;
}

export const CarList: React.FC<CarListProps> = ({
  cars,
  title,
  resultsCount,
  priceInfo,
  priceAmount,
  pricePeriod,
  showHeader = true,
  className = '',
  onReserve,
}) => {
  const classNames = [styles.list, className].filter(Boolean).join(' ');

  return (
    <section className={classNames} aria-label="Available cars">
      {showHeader && (title || priceInfo) && (
        <header className={styles.list__header}>
          <div className={styles.list__headerLeft}>
            {title && (
              <h2 className={styles.list__title}>{title}</h2>
            )}
            {resultsCount !== undefined && (
              <span className={styles.list__resultsCount}>
                ({resultsCount}) Resultados
              </span>
            )}
          </div>
          {priceInfo && (
            <div className={styles.list__headerRight}>
              <div className={styles.list__priceLabel}>
                <span className={styles.list__priceLabelBlue}>{priceInfo}</span>
                {' '}
                <span className={styles.list__priceLabelGray}>Desde</span>
              </div>
              {priceAmount && (
                <div className={styles.list__priceRow}>
                  <span className={styles.list__priceAmount}>{priceAmount}</span>
                  {pricePeriod && (
                    <span className={styles.list__pricePeriod}>{pricePeriod}</span>
                  )}
                </div>
              )}
            </div>
          )}
        </header>
      )}

      <div className={styles.list__items}>
        {cars.map((car) => (
          <CarCard
            key={car.id}
            {...car}
            onReserve={onReserve}
          />
        ))}
      </div>

      {cars.length === 0 && (
        <div className={styles.list__empty}>
          <Text variant="body" color="muted">
            No se encontraron vehículos disponibles para esta categoría.
          </Text>
        </div>
      )}
    </section>
  );
};
