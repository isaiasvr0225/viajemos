import React from 'react';
import { Text, Badge } from '@/components/atoms';
import styles from './PriceDisplay.module.scss';

export interface PriceDisplayProps {
  originalPrice?: number;
  currentPrice: number;
  totalPrice?: number;
  discount?: number;
  currency?: string;
  period?: string;
  className?: string;
}

const formatPrice = (price: number, currency: string): string => {
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price);
};

export const PriceDisplay: React.FC<PriceDisplayProps> = ({
  originalPrice,
  currentPrice,
  totalPrice,
  discount,
  currency = 'COP',
  period = '/día',
  className = '',
}) => {
  const classNames = [styles.price, className].filter(Boolean).join(' ');

  return (
    <div className={classNames}>
      <div className={styles.price__main}>
        {originalPrice && (
          <Text variant="caption" color="muted" strikethrough className={styles.price__original}>
            {formatPrice(originalPrice, currency)}
          </Text>
        )}
        {discount && (
          <Badge variant="discount">-{discount}%</Badge>
        )}
      </div>
      <div className={styles.price__current}>
        <span className={styles.price__amount}>
          {formatPrice(currentPrice, currency)}
        </span>
        <Text variant="caption" color="muted">
          {period}
        </Text>
      </div>
      {totalPrice && (
        <Text variant="caption" color="secondary" className={styles.price__total}>
          Total {formatPrice(totalPrice, currency)}
        </Text>
      )}
    </div>
  );
};
