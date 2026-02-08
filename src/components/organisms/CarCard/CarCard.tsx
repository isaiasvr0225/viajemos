'use client';

import React from 'react';
import Image from 'next/image';
import { Text, type ButtonVariant } from '@/components/atoms';
import { CarSpecs, ProviderInfo, InsuranceOption } from '@/components/molecules';
import type { CarSpec } from '@/components/molecules/CarSpecs';
import type { ProviderName } from '@/components/molecules/ProviderInfo';
import type { InsuranceFeature } from '@/components/molecules/InsuranceOption';
import styles from './CarCard.module.scss';

export interface InsuranceData {
  type: 'with-insurance' | 'without-insurance';
  title: string;
  subtitle: string;
  features: InsuranceFeature[];
  originalPrice?: number;
  currentPrice: number;
  totalPrice?: number;
  discount?: number;
  badge?: {
    text: string;
    variant: 'recommended' | 'offer';
  };
  buttonVariant?: ButtonVariant;
  buttonText?: string;
}

export interface CarCardProps {
  id: string;
  provider: {
    name: ProviderName;
    displayName: string;
    rating: number;
    location?: string;
    logoImage?: string;
    desktopLogoImage?: string;
  };
  car: {
    name: string;
    category: string;
    image: string;
  };
  specs: CarSpec[];
  insuranceOptions: InsuranceData[];
  hasInsuranceBadge?: boolean;
  className?: string;
  onReserve?: (carId: string, insuranceType: string) => void;
}

export const CarCard: React.FC<CarCardProps> = ({
  id,
  provider,
  car,
  specs,
  insuranceOptions,
  hasInsuranceBadge = true,
  className = '',
  onReserve,
}) => {
  const classNames = [styles.card, className].filter(Boolean).join(' ');

  const handleReserve = (insuranceType: string) => {
    onReserve?.(id, insuranceType);
  };

  return (
    <article className={classNames} aria-labelledby={`car-${id}-title`}>
      <div className={styles.card__main}>
        <div className={styles.card__providerRow}>
          <ProviderInfo
            name={provider.name}
            displayName={provider.displayName}
            rating={provider.rating}
            location={provider.location}
            logoImage={provider.logoImage}
            desktopLogoImage={provider.desktopLogoImage}
          />
          {hasInsuranceBadge && (
            <Image
              src="/images/security.png"
              alt="Seguro de Viaje Incluido Gratis"
              width={80}
              height={80}
              className={styles.card__securityBadge}
            />
          )}
        </div>

        <div className={styles.card__body}>
          <div className={styles.card__imageSection}>
            <Image
              src={car.image}
              alt={car.name}
              width={200}
              height={120}
              className={styles.card__image}
            />
          </div>

          <div className={styles.card__carInfo}>
            <span className={styles.card__category} id={`car-${id}-title`}>
              {car.category}
            </span>
            <div className={styles.card__carName}>
              <span className={styles.card__carModel}>
                {car.name.split(' o ')[0]}
              </span>
              {car.name.includes(' o ') && (
                <>
                  <span className={styles.card__carNameSeparator}>{' '}o{' '}</span>
                  <span className={styles.card__carNameSimilar}>{car.name.split(' o ')[1]}</span>
                </>
              )}
            </div>
            <CarSpecs specs={specs} size="sm" className={styles.card__specs} />
          </div>
        </div>
      </div>

      <div className={styles.card__options}>
        {insuranceOptions.map((option, index) => (
          <InsuranceOption
            key={index}
            type={option.type}
            title={option.title}
            subtitle={option.subtitle}
            features={option.features}
            originalPrice={option.originalPrice}
            currentPrice={option.currentPrice}
            totalPrice={option.totalPrice}
            discount={option.discount}
            badge={option.badge}
            buttonVariant={option.buttonVariant}
            buttonText={option.buttonText}
            onSelect={() => handleReserve(option.type)}
          />
        ))}
      </div>
    </article>
  );
};
