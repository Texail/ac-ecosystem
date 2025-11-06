// src/components/shorts/ShortsList/ShortsList.jsx
import React from 'react';
import ShortCard from '../ShortCard/ShortCard';
import Loading from '../../common/Loading/Loading';
import styles from './ShortsList.module.css';

const ShortsList = ({
  shorts,
  loading = false,
  error = null,
  emptyMessage = "No shorts available",
  onShortClick,
  cardSize = 'default',
  layout = 'carousel'
}) => {
  if (loading) {
    return (
      <div className={styles.loadingContainer}>
        <Loading />
      </div>
    );
  }

  if (error) {
    return (
      <div className={styles.error}>
        <p>Error: {error}</p>
        <button 
          className={styles.retryButton}
          onClick={() => window.location.reload()}
        >
          Try Again
        </button>
      </div>
    );
  }

  if (!shorts || shorts.length === 0) {
    return (
      <div className={styles.empty}>
        <p>{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className={`${styles.shortsList} ${styles[layout]}`}>
      {shorts.map(short => (
        <ShortCard
          key={short.id}
          short={short}
          onClick={onShortClick}
          size={cardSize}
        />
      ))}
    </div>
  );
};

export default ShortsList;