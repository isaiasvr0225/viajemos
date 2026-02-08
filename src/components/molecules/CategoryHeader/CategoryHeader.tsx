import React from 'react';
import styles from './CategoryHeader.module.scss';

export interface CategoryHeaderProps {
  title: string;
  mobileTitle?: string;
  resultsCount?: number;
  priceInfo?: string;
  mobilePriceInfo?: string;
  priceAmount?: string;
  pricePeriod?: string;
  className?: string;
}

export const CategoryHeader: React.FC<CategoryHeaderProps> = ({
  title,
  mobileTitle,
  resultsCount,
  priceInfo,
  mobilePriceInfo,
  priceAmount,
  pricePeriod,
  className = '',
}) => {
  const classNames = [styles.header, className].filter(Boolean).join(' ');

  return (
    <header className={classNames}>
      <div className={styles.header__left}>
        {mobileTitle && (
          <h2 className={`${styles.header__title} ${styles.header__titleMobile}`}>{mobileTitle}</h2>
        )}
        <h2 className={`${styles.header__title} ${mobileTitle ? styles.header__titleDesktop : ''}`}>{title}</h2>
        {resultsCount !== undefined && (
          <span className={styles.header__resultsCount}>
            ({resultsCount}) Resultados
          </span>
        )}
      </div>
      {priceInfo && (
        <div className={styles.header__right}>
          <div className={styles.header__priceLabel}>
            {mobilePriceInfo && (
              <span className={`${styles.header__priceLabelBlue} ${styles.header__priceLabelMobile}`}>{mobilePriceInfo}</span>
            )}
            <span className={`${styles.header__priceLabelBlue} ${mobilePriceInfo ? styles.header__priceLabelDesktop : ''}`}>{priceInfo}</span>
            {' '}
            <span className={styles.header__priceLabelGray}>Desde</span>
          </div>
          {priceAmount && (
            <div className={styles.header__priceRow}>
              <span className={styles.header__priceAmount}>{priceAmount}</span>
              {pricePeriod && (
                <span className={styles.header__pricePeriod}>{pricePeriod}</span>
              )}
            </div>
          )}
        </div>
      )}
    </header>
  );
};
