import React from 'react';
import styles from './Text.module.scss';

export type TextVariant =
  | 'h1'
  | 'h2'
  | 'h3'
  | 'h4'
  | 'body'
  | 'body-sm'
  | 'caption'
  | 'label'
  | 'price'
  | 'price-sm';

export type TextColor = 'primary' | 'secondary' | 'muted' | 'success' | 'error' | 'inherit';
export type TextWeight = 'light' | 'regular' | 'medium' | 'semibold' | 'bold';

export interface TextProps {
  variant?: TextVariant;
  color?: TextColor;
  weight?: TextWeight;
  as?: React.ElementType;
  className?: string;
  children: React.ReactNode;
  strikethrough?: boolean;
  id?: string;
}

const defaultElements: Record<TextVariant, React.ElementType> = {
  h1: 'h1',
  h2: 'h2',
  h3: 'h3',
  h4: 'h4',
  body: 'p',
  'body-sm': 'p',
  caption: 'span',
  label: 'span',
  price: 'span',
  'price-sm': 'span',
};

export const Text: React.FC<TextProps> = ({
  variant = 'body',
  color = 'primary',
  weight,
  as,
  className = '',
  children,
  strikethrough = false,
  id,
}) => {
  const Component = as || defaultElements[variant];

  const classNames = [
    styles.text,
    styles[`text--${variant}`],
    styles[`text--${color}`],
    weight ? styles[`text--${weight}`] : '',
    strikethrough ? styles['text--strikethrough'] : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return <Component className={classNames} id={id}>{children}</Component>;
};
