// src/components/video/VideoCard/VideoCard.jsx
import React from 'react';
import { formatDuration, formatViews, formatDate } from '../../../utils/formatters';
import styles from './VideoCard.module.css';

const VideoCard = ({ 
  video, 
  onClick, 
  showDescription = true,
  showStats = true,
  size = 'medium'
}) => {
  const handleClick = () => {
    if (onClick) {
      onClick(video);
    } else {
      window.open(video.video_url, '_blank');
    }
  };

  return (
    <div 
      className={`${styles.videoCard} ${styles[size]}`}
      onClick={handleClick}
      data-testid="video-card"
    >
      <div className={styles.thumbnail}>
        <img 
          src={video.thumbnail_url} 
          alt={video.title}
          loading="lazy"
        />
        <div className={styles.duration}>
          {formatDuration(video.duration_seconds)}
        </div>
        <div className={styles.platformBadge}>
          YouTube
        </div>
      </div>
      
      <div className={styles.content}>
        <h3 className={styles.title}>{video.title}</h3>
        
        <div className={styles.meta}>
          <span className={styles.username}>@{video.telegram_username}</span>
          
          {showStats && (
            <div className={styles.stats}>
              <span className={styles.views}>
                {formatViews(video.views)} views
              </span>
              <span className={styles.date}>
                {formatDate(video.created_at)}
              </span>
            </div>
          )}
        </div>

        {showDescription && video.description && (
          <p className={styles.description}>{video.description}</p>
        )}
        
        <div className={styles.actions}>
          <span className={styles.externalLink}>
            Watch on YouTube →
          </span>
        </div>
      </div>
    </div>
  );
};

export default VideoCard;