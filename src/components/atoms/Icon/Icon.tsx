import React from 'react';
import styles from './Icon.module.scss';

export type IconName =
  | 'user'
  | 'users'
  | 'luggage'
  | 'snowflake'
  | 'cog'
  | 'location'
  | 'check'
  | 'shield'
  | 'help'
  | 'globe'
  | 'chevron-down'
  | 'menu'
  | 'close'
  | 'info'
  | 'airplane';

export type IconSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

export interface IconProps {
  name: IconName;
  size?: IconSize;
  className?: string;
  color?: string;
  'aria-label'?: string;
}

// Simple fill-based icons (viewBox 24x24)
const fillIconPaths: Partial<Record<IconName, string>> = {
  user: 'M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z',
  location:
    'M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z',
  check: 'M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z',
  shield:
    'M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm-2 16l-4-4 1.41-1.41L10 14.17l6.59-6.59L18 9l-8 8z',
  help: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 17h-2v-2h2v2zm2.07-7.75l-.9.92C13.45 12.9 13 13.5 13 15h-2v-.5c0-1.1.45-2.1 1.17-2.83l1.24-1.26c.37-.36.59-.86.59-1.41 0-1.1-.9-2-2-2s-2 .9-2 2H8c0-2.21 1.79-4 4-4s4 1.79 4 4c0 .88-.36 1.68-.93 2.25z',
  globe:
    'M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zm6.93 6h-2.95c-.32-1.25-.78-2.45-1.38-3.56 1.84.63 3.37 1.91 4.33 3.56zM12 4.04c.83 1.2 1.48 2.53 1.91 3.96h-3.82c.43-1.43 1.08-2.76 1.91-3.96zM4.26 14C4.1 13.36 4 12.69 4 12s.1-1.36.26-2h3.38c-.08.66-.14 1.32-.14 2 0 .68.06 1.34.14 2H4.26zm.82 2h2.95c.32 1.25.78 2.45 1.38 3.56-1.84-.63-3.37-1.9-4.33-3.56zm2.95-8H5.08c.96-1.66 2.49-2.93 4.33-3.56C8.81 5.55 8.35 6.75 8.03 8zM12 19.96c-.83-1.2-1.48-2.53-1.91-3.96h3.82c-.43 1.43-1.08 2.76-1.91 3.96zM14.34 14H9.66c-.09-.66-.16-1.32-.16-2 0-.68.07-1.35.16-2h4.68c.09.65.16 1.32.16 2 0 .68-.07 1.34-.16 2zm.25 5.56c.6-1.11 1.06-2.31 1.38-3.56h2.95c-.96 1.65-2.49 2.93-4.33 3.56zM16.36 14c.08-.66.14-1.32.14-2 0-.68-.06-1.34-.14-2h3.38c.16.64.26 1.31.26 2s-.1 1.36-.26 2h-3.38z',
  'chevron-down': 'M7.41 8.59L12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z',
  menu: 'M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z',
  close: 'M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z',
  info: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z',
  airplane: 'M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z',
};

// Stroke-based icons from design SVGs (viewBox 16x16)
const strokeIconNames: Set<IconName> = new Set(['users', 'luggage', 'snowflake', 'cog']);

const StrokeIconContent: Record<string, React.ReactNode> = {
  users: (
    <>
      <g transform="translate(10.22 1.333)">
        <path d="M1.78,3.44a.4.4,0,0,0-.127,0,1.723,1.723,0,1,1,.127,0Z" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6"/>
        <path d="M.02,3.293a3.756,3.756,0,0,0,2.627-.48,1.274,1.274,0,0,0,0-2.28A3.78,3.78,0,0,0,0,.06" transform="translate(1.073 5)" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6"/>
      </g>
      <g transform="translate(1.335 1.333)">
        <path d="M1.66,3.44a.4.4,0,0,1,.127,0,1.723,1.723,0,1,0-.127,0Z" transform="translate(0.985)" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6"/>
        <path d="M3.332,3.293A3.756,3.756,0,0,1,.7,2.813,1.274,1.274,0,0,1,.7.533,3.78,3.78,0,0,1,3.352.06" transform="translate(0 5)" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6"/>
      </g>
      <g transform="translate(5.355 6.313)">
        <path d="M1.78,3.44a.4.4,0,0,0-.127,0,1.723,1.723,0,1,1,.127,0Z" transform="translate(0.865)" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6"/>
        <path d="M.7.53a1.274,1.274,0,0,0,0,2.28,3.785,3.785,0,0,0,3.88,0,1.274,1.274,0,0,0,0-2.28A3.816,3.816,0,0,0,.7.53Z" transform="translate(0 5.01)" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6"/>
      </g>
    </>
  ),
  luggage: (
    <>
      <path d="M3.28,0h4.8c2.267,0,2.493,1.06,2.647,2.353l.6,5c.193,1.64-.313,2.98-2.647,2.98H2.686c-2.34,0-2.847-1.34-2.647-2.98l.6-5C.786,1.06,1.013,0,3.28,0Z" transform="translate(2.32 4.333)" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6"/>
      <path d="M0,4V1.667A1.575,1.575,0,0,1,1.667,0h2A1.575,1.575,0,0,1,5.333,1.667V4" transform="translate(5.333 1.333)" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6"/>
      <path d="M8.273,0H0" transform="translate(5.333 11.354)" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6"/>
    </>
  ),
  snowflake: (
    <>
      <path d="M0,3.667V0" transform="translate(8 2)" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6"/>
      <path d="M0,3.667V0" transform="translate(8 10.333)" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6"/>
      <path d="M0,0H2.667" transform="translate(6.667 2)" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6"/>
      <path d="M0,0H2.667" transform="translate(6.667 14)" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6"/>
      <path d="M3.173,1.833,0,0" transform="translate(2.807 5)" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6"/>
      <path d="M3.173,1.833,0,0" transform="translate(10.02 9.167)" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6"/>
      <path d="M0,2.307,1.333,0" transform="translate(2.14 3.846)" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6"/>
      <path d="M0,2.307,1.333,0" transform="translate(12.527 9.846)" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6"/>
      <path d="M4.667,2.333A2.333,2.333,0,0,1,.313,3.5a2.333,2.333,0,1,1,4.04-2.333A2.314,2.314,0,0,1,4.667,2.333Z" transform="translate(5.667 5.667)" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6"/>
      <path d="M3.173,0,0,1.833" transform="translate(10.02 5)" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6"/>
      <path d="M3.173,0,0,1.833" transform="translate(2.807 9.167)" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6"/>
      <path d="M1.333,2.307,0,0" transform="translate(12.527 3.846)" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6"/>
      <path d="M1.333,2.307,0,0" transform="translate(2.14 9.846)" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6"/>
    </>
  ),
  cog: (
    <>
      <path d="M0,0H8" transform="translate(2.667 12) rotate(-90)" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6"/>
      <path d="M2.667,1.333A1.333,1.333,0,1,1,1.333,0,1.333,1.333,0,0,1,2.667,1.333Z" transform="translate(6.667 4) rotate(-90)" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6"/>
      <path d="M2.667,1.333A1.333,1.333,0,1,1,1.333,0,1.333,1.333,0,0,1,2.667,1.333Z" transform="translate(1.333 4) rotate(-90)" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6"/>
      <path d="M2.667,1.333A1.333,1.333,0,1,1,1.333,0,1.333,1.333,0,0,1,2.667,1.333Z" transform="translate(12 4) rotate(-90)" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6"/>
      <path d="M2.667,1.333A1.333,1.333,0,1,1,1.333,0,1.333,1.333,0,0,1,2.667,1.333Z" transform="translate(6.667 14.667) rotate(-90)" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6"/>
      <path d="M2.667,1.333A1.333,1.333,0,1,1,1.333,0,1.333,1.333,0,0,1,2.667,1.333Z" transform="translate(1.333 14.667) rotate(-90)" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6"/>
      <path d="M0,0H8" transform="translate(8 12) rotate(-90)" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6"/>
      <path d="M0,0V8.615a1.768,1.768,0,0,0,2,2H4.667" transform="translate(2.719 8.667) rotate(-90)" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6"/>
    </>
  ),
};

export const Icon: React.FC<IconProps> = ({
  name,
  size = 'md',
  className = '',
  color,
  'aria-label': ariaLabel,
}) => {
  const classNames = [styles.icon, styles[`icon--${size}`], className]
    .filter(Boolean)
    .join(' ');

  // Stroke-based icons use viewBox 16x16
  if (strokeIconNames.has(name)) {
    return (
      <svg
        className={classNames}
        viewBox="0 0 16 16"
        fill="none"
        style={color ? { color } : undefined}
        role={ariaLabel ? 'img' : 'presentation'}
        aria-label={ariaLabel}
        aria-hidden={!ariaLabel}
      >
        {StrokeIconContent[name]}
      </svg>
    );
  }

  // Fill-based icons use viewBox 24x24
  return (
    <svg
      className={classNames}
      viewBox="0 0 24 24"
      fill="currentColor"
      style={color ? { color } : undefined}
      role={ariaLabel ? 'img' : 'presentation'}
      aria-label={ariaLabel}
      aria-hidden={!ariaLabel}
    >
      <path d={fillIconPaths[name] || ''} />
    </svg>
  );
};
