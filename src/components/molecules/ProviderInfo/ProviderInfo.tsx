import React from 'react';
import Image from 'next/image';
import { Rating, Text, Icon } from '@/components/atoms';
import styles from './ProviderInfo.module.scss';

export type ProviderName = 'hertz' | 'avis' | 'dollar' | 'budget' | 'alamo';

export interface ProviderInfoProps {
  name: ProviderName;
  displayName: string;
  rating: number;
  location?: string;
  logoImage?: string;
  desktopLogoImage?: string;
  className?: string;
}

interface ProviderStyle {
  bgColor: string;
  textColor: string;
  fontStyle?: 'italic' | 'normal';
}

const providerStyles: Record<ProviderName, ProviderStyle> = {
  hertz: { bgColor: '#ffd100', textColor: '#000000', fontStyle: 'italic' },
  avis: { bgColor: '#d4002a', textColor: '#ffffff' },
  dollar: { bgColor: '#007a3d', textColor: '#ffffff' },
  budget: { bgColor: '#f37021', textColor: '#ffffff' },
  alamo: { bgColor: '#00529b', textColor: '#ffffff' },
};

export const ProviderInfo: React.FC<ProviderInfoProps> = ({
  name,
  displayName,
  rating,
  location,
  logoImage,
  desktopLogoImage,
  className = '',
}) => {
  const classNames = [styles.provider, className].filter(Boolean).join(' ');
  const style = providerStyles[name];

  const renderLogo = (src: string, extraClass?: string) => (
    <Image
      src={src}
      alt={displayName}
      width={100}
      height={24}
      className={`${styles.provider__logoImg} ${extraClass || ''}`}
    />
  );

  return (
    <div className={classNames}>
      <div className={styles.provider__row}>
        {logoImage ? (
          desktopLogoImage ? (
            <>
              {renderLogo(logoImage, styles['provider__logoImg--mobile'])}
              {renderLogo(desktopLogoImage, styles['provider__logoImg--desktop'])}
            </>
          ) : (
            renderLogo(logoImage)
          )
        ) : (
          <div
            className={`${styles.provider__logo} ${styles[`provider__logo--${name}`]}`}
            style={{
              backgroundColor: style.bgColor,
              color: style.textColor,
            }}
          >
            <span
              className={styles.provider__name}
              style={{ fontStyle: style.fontStyle || 'normal' }}
            >
              {displayName}
            </span>
          </div>
        )}
        <Rating value={rating} size="sm" />
      </div>
      {location && (
        <div className={styles.provider__location}>
          <Icon name="airplane" size="sm" color="#0583FF" />
          <span className={styles.provider__locationText}>{location} {'>'}</span>
        </div>
      )}
    </div>
  );
};
