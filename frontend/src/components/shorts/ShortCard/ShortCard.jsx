// src/components/shorts/ShortCard/ShortCard.jsx
import React from 'react';
import { formatViews } from '../../../utils/formatters';
import styles from './ShortCard.module.css';

const ShortCard = ({ 
  short, 
  onClick,
  showViews = true,
  size = 'default'
}) => {
  const handleClick = () => {
    if (onClick) {
      onClick(short);
    } else {
      window.open(short.video_url, '_blank');
    }
  };

  return (
    <div 
      className={`${styles.shortCard} ${styles[size]}`}
      onClick={handleClick}
      data-testid="short-card"
    >
      <div className={styles.thumbnail}>
        <img 
          src={short.thumbnail_url}
          alt={short.title}
          loading="lazy"
        />
        <div className={styles.duration}>
          {short.duration_seconds}s
        </div>
        <div className={styles.platformBadge}>
          Shorts
        </div>
      </div>
      
      <div className={styles.content}>
        <h3 className={styles.title}>{short.title}</h3>
        
        <div className={styles.meta}>
          <span className={styles.username}>@{short.telegram_username}</span>
          
          {showViews && (
            <span className={styles.views}>
              {formatViews(short.views)} views
            </span>
          )}
        </div>
        
        <div className={styles.actions}>
          <span className={styles.watchLink}>
            Watch →
          </span>
        </div>
      </div>
    </div>
  );
};

export default ShortCard;