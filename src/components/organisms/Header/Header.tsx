'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import styles from './Header.module.scss';

export interface HeaderProps {
  className?: string;
}

const DollarIcon = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
    <path d="M0,5.242A1.7,1.7,0,0,0,1.665,6.99H3.547A1.491,1.491,0,0,0,5,5.467a1.312,1.312,0,0,0-.99-1.448L.99,2.97A1.312,1.312,0,0,1,0,1.522,1.491,1.491,0,0,1,1.455,0H3.337A1.7,1.7,0,0,1,5,1.747" transform="translate(6.504 5.505)" stroke="#150a44" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6"/>
    <path d="M0,0V9" transform="translate(9 4.5)" stroke="#150a44" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6"/>
    <path d="M9.75,15H5.25C1.5,15,0,13.5,0,9.75V5.25C0,1.5,1.5,0,5.25,0h4.5C13.5,0,15,1.5,15,5.25v4.5C15,13.5,13.5,15,9.75,15Z" transform="translate(1.5 1.5)" stroke="#150a44" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6"/>
  </svg>
);

const UserIcon = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
    <path d="M9.21,3.488a8.364,8.364,0,0,1-2.355.285h-4.5A8.364,8.364,0,0,1,0,3.488C.165,1.538,2.167,0,4.6,0S9.045,1.538,9.21,3.488Z" transform="translate(4.395 12.727)" stroke="#150a44" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6"/>
    <path d="M9.75,0H5.25C1.5,0,0,1.5,0,5.25v4.5c0,2.835.855,4.387,2.9,4.965.165-1.95,2.167-3.488,4.6-3.488s4.44,1.538,4.6,3.488c2.04-.578,2.9-2.13,2.9-4.965V5.25C15,1.5,13.5,0,9.75,0ZM7.5,9.127a2.689,2.689,0,1,1,2.685-2.692A2.689,2.689,0,0,1,7.5,9.127Z" transform="translate(1.5 1.5)" stroke="#150a44" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6"/>
    <path d="M5.37,2.685A2.685,2.685,0,1,1,2.685,0,2.689,2.689,0,0,1,5.37,2.685Z" transform="translate(6.315 5.25)" stroke="#150a44" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6"/>
  </svg>
);

const MessageQuestionIcon = () => (
  <svg width="18" height="18" viewBox="-1 -1 20 20" fill="none" overflow="visible">
    <path d="M12.75,9.885a1.155,1.155,0,0,1-.96.51H4.665L2.04,12.99a.785.785,0,0,1-1.29-.6V3.375A2.274,2.274,0,0,1,3.075.75H9.93a2.266,2.266,0,0,1,2.325,1.973" transform="translate(2.25 2.25)" stroke="#150a44" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6" strokeMiterlimit="10"/>
    <path d="M0,.81A1.77,1.77,0,0,1,1.89,0,1.787,1.787,0,0,1,3.72,1.44a1.779,1.779,0,0,1-1.44,1.44.563.563,0,0,0-.39.51v.36" transform="translate(7.14 5.25)" stroke="#150a44" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6"/>
    <circle cx="0.5" cy="0.5" r="0.5" transform="translate(8.5 11)" fill="#150a44"/>
  </svg>
);

export const Header: React.FC<HeaderProps> = ({ className = '' }) => {
  const classNames = [styles.header, className].filter(Boolean).join(' ');

  return (
    <header className={classNames}>
      <div className={styles.header__container}>
        <Link href="/" className={styles.header__logo} aria-label="Viajemos - Inicio">
          <Image
            src="/images/logo.png"
            alt="Viajemos"
            width={120}
            height={28}
            className={styles.header__logoImg}
          />
        </Link>

        {/* Mobile compact icons */}
        <div className={styles.header__mobileIcons}>
          <button className={styles.header__iconButton} type="button" aria-label="Moneda">
            <DollarIcon />
          </button>
          <button className={styles.header__iconButton} type="button" aria-label="Colombia">
            <Image
              src="/images/icons/co.png"
              alt="Colombia"
              width={24}
              height={24}
              className={styles.header__flagImg}
            />
          </button>
          <button className={styles.header__iconButton} type="button" aria-label="Usuario">
            <UserIcon />
          </button>
        </div>

        {/* Desktop navigation */}
        <nav className={styles.header__nav} aria-label="Main navigation">
          <ul className={styles.header__navList}>
            <li className={styles.header__navItem}>
              <button className={styles.header__navButton} type="button">
                <DollarIcon />
                <span className={styles.header__navText}>COP</span>
              </button>
            </li>
            <li className={styles.header__navItem}>
              <button className={styles.header__navButton} type="button">
                <Image
                  src="/images/icons/co.png"
                  alt="Colombia"
                  width={20}
                  height={20}
                  className={styles.header__flagImg}
                />
                <span className={styles.header__navText}>Español</span>
              </button>
            </li>
            <li className={styles.header__navItem}>
              <Link href="/login" className={styles.header__navLink}>
                <UserIcon />
                <span className={styles.header__navText}>Iniciar Sesión</span>
              </Link>
            </li>
            <li className={styles.header__navItem}>
              <Link href="/help" className={styles.header__navLink}>
                <MessageQuestionIcon />
                <span className={styles.header__navText}>Ayuda</span>
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};
