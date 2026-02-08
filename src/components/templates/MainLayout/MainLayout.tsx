import React from 'react';
import { Header } from '@/components/organisms';
import styles from './MainLayout.module.scss';

export interface MainLayoutProps {
  children: React.ReactNode;
  sidebar?: React.ReactNode;
  topContent?: React.ReactNode;
  showSidebar?: boolean;
}

export const MainLayout: React.FC<MainLayoutProps> = ({
  children,
  sidebar,
  topContent,
  showSidebar = true,
}) => {
  return (
    <div className={styles.layout}>
      <Header />
      {topContent && (
        <div className={styles.layout__topBar}>{topContent}</div>
      )}
      <div className={styles.layout__container}>
        <div className={styles.layout__body}>
          {showSidebar && sidebar && (
            <div className={styles.layout__sidebar}>{sidebar}</div>
          )}
          <main className={styles.layout__main}>{children}</main>
        </div>
      </div>
    </div>
  );
};
