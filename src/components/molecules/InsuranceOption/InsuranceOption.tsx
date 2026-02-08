'use client';

import React from 'react';
import { Badge, Button, type ButtonVariant } from '@/components/atoms';
import { PriceDisplay } from '@/components/molecules/PriceDisplay';
import styles from './InsuranceOption.module.scss';

const featureIconMap: Record<string, string> = {
  check: '/images/icons/shield-tick.svg',
  shield: '/images/icons/security-user.svg',
  slash: '/images/icons/shield-slash.svg',
};

const formatPrice = (price: number): string => {
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price);
};

export interface InsuranceFeature {
  label: string;
  included: boolean;
  icon?: 'check' | 'shield' | 'slash';
}

export interface InsuranceOptionProps {
  type: 'with-insurance' | 'without-insurance';
  title: string;
  subtitle: string;
  description?: string;
  features?: InsuranceFeature[];
  originalPrice?: number;
  currentPrice: number;
  totalPrice?: number;
  discount?: number;
  badge?: {
    text: string;
    variant: 'recommended' | 'offer';
  };
  isSelected?: boolean;
  buttonVariant?: ButtonVariant;
  buttonText?: string;
  onSelect?: () => void;
  className?: string;
}

export const InsuranceOption: React.FC<InsuranceOptionProps> = ({
  type,
  title,
  subtitle,
  features = [],
  originalPrice,
  currentPrice,
  totalPrice,
  discount,
  badge,
  isSelected = false,
  buttonVariant = 'outline',
  buttonText = 'Reservar',
  onSelect,
  className = '',
}) => {
  const classNames = [
    styles.option,
    styles[`option--${type}`],
    isSelected ? styles['option--selected'] : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <article className={classNames} aria-label={`Opción de seguro: ${title} - ${subtitle}`}>
      {/* Row 1 left: Title */}
      <div className={styles.option__titleGroup}>
        <span className={styles.option__title}>{title}</span>
        <span className={styles.option__separator}> - </span>
        <span className={styles.option__subtitle}>{subtitle}</span>
      </div>

      {/* Mobile only: Price */}
      <div className={styles.option__mobilePrice}>
        <PriceDisplay
          originalPrice={originalPrice}
          currentPrice={currentPrice}
          totalPrice={totalPrice}
          discount={discount}
        />
      </div>

      {/* Desktop Row 1 right: Original price + discount */}
      <div className={styles.option__priceTop}>
        {originalPrice && (
          <span className={styles.option__strikePrice}>Antes {formatPrice(originalPrice)}</span>
        )}
        {discount && <Badge variant="discount">-{discount}%</Badge>}
      </div>

      {/* Row 2 left: Features */}
      {features.length > 0 && (
        <ul className={styles.option__features} aria-label="Características del seguro">
          {features.map((feature, index) => (
            <li key={index} className={styles.option__feature}>
              <img
                src={featureIconMap[feature.icon || 'check']}
                alt=""
                className={styles.option__featureIcon}
              />
              <span className={styles.option__featureText}>
                {feature.label}
              </span>
            </li>
          ))}
        </ul>
      )}

      {/* Desktop Row 2 right: Current price */}
      <div className={styles.option__priceMiddle}>
        <span className={styles.option__amount}>{formatPrice(currentPrice)}</span>
        <span className={styles.option__period}>| día</span>
      </div>

      {/* Mobile only: Badge row */}
      {badge && (
        <div className={styles.option__mobileBadge}>
          <Badge variant={badge.variant}>{badge.text}</Badge>
        </div>
      )}

      {/* Row 3 left: Footer */}
      <div className={styles.option__footer}>
        <button className={styles.option__link} type="button">
          <span className={styles.option__linkText}>Ver Detalles</span>
          <img src="/images/icons/info-circle.svg" alt="" className={styles.option__linkIcon} />
        </button>
        {badge && (
          <span className={styles.option__desktopBadge}>
            <Badge variant={badge.variant}>{badge.text}</Badge>
          </span>
        )}
        <div className={styles.option__mobileButton}>
          <Button variant={buttonVariant} onClick={onSelect}>
            {buttonText}
          </Button>
        </div>
      </div>

      {/* Desktop Row 3 right: Total price */}
      <div className={styles.option__priceBottom}>
        {totalPrice && (
          <span className={styles.option__totalText}>Total {formatPrice(totalPrice)}</span>
        )}
      </div>

      {/* Desktop: Button column spanning all rows */}
      <div className={styles.option__buttonCol}>
        <Button variant={buttonVariant} onClick={onSelect}>
          {buttonText}
        </Button>
      </div>
    </article>
  );
};
