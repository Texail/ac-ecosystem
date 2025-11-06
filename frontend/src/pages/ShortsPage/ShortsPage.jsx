// src/pages/ShortsPage/ShortsPage.jsx
import React from 'react';
import { useVideo } from '../../context/VideoContext';
import ShortsList from '../../components/shorts/ShortsList/ShortsList';
import styles from './ShortsPage.module.css';

const ShortsPage = () => {
  const { shorts, loading, error } = useVideo();

  const handleShortClick = (short) => {
    window.open(short.video_url, '_blank');
  };

  return (
    <div className={styles.shortsPage}>
      <header className={styles.header}>
        <h1 className={styles.title}>Short videos</h1>
        <p className={styles.subtitle}>
          {loading ? 'Loading shorts...' : `${shorts.length} shorts`}
        </p>
      </header>

      <main className={styles.main}>
        <ShortsList
          shorts={shorts}
          loading={loading}
          error={error}
          onShortClick={handleShortClick}
          layout="carousel"
          cardSize="default"
          emptyMessage="No shorts available"
        />
      </main>
    </div>
  );
};

export default ShortsPage;