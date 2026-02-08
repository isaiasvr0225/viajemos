import React from 'react';
import { Icon, IconName } from '@/components/atoms';
import styles from './CarSpecs.module.scss';

export interface CarSpec {
  icon: IconName;
  value: string | number;
  label?: string;
}

export interface CarSpecsProps {
  specs: CarSpec[];
  size?: 'sm' | 'md';
  className?: string;
}

export const CarSpecs: React.FC<CarSpecsProps> = ({
  specs,
  size = 'md',
  className = '',
}) => {
  const classNames = [styles.specs, styles[`specs--${size}`], className]
    .filter(Boolean)
    .join(' ');

  return (
    <ul className={classNames} role="list" aria-label="Car specifications">
      {specs.map((spec, index) => (
        <li key={index} className={styles.specs__item}>
          <Icon
            name={spec.icon}
            size={size === 'sm' ? 'sm' : 'md'}
            aria-label={spec.label || String(spec.value)}
          />
          <span className={styles.specs__value}>{spec.value}</span>
        </li>
      ))}
    </ul>
  );
};
