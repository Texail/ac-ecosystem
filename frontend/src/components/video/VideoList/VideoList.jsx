// src/components/video/VideoList/VideoList.jsx
import React from 'react';
import VideoCard from '../VideoCard/VideoCard';
import Loading from '../../common/Loading/Loading';
import styles from './VideoList.module.css';

const VideoList = ({ 
  videos, 
  loading = false, 
  error = null,
  emptyMessage = "No videos available",
  onVideoClick,
  cardSize = 'medium',
  layout = 'grid'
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
        <h3>Connection Error</h3>
        <p>Unable to load videos from server.</p>
        <p className={styles.errorDetail}>{error}</p>
        <button 
          className={styles.retryButton}
          onClick={() => window.location.reload()}
        >
          Retry Connection
        </button>
      </div>
    );
  }

  if (!videos || videos.length === 0) {
    return (
      <div className={styles.empty}>
        <div className={styles.emptyIcon}>📹</div>
        <h3>No Videos Found</h3>
        <p>{emptyMessage}</p>
        <p className={styles.emptyHint}>
          Make sure your backend server is running on ports 8000 and 8800
        </p>
      </div>
    );
  }

  return (
    <div className={`${styles.videoList} ${styles[layout]}`}>
      {videos.map(video => (
        <VideoCard
          key={video.id}
          video={video}
          onClick={onVideoClick}
          size={cardSize}
        />
      ))}
    </div>
  );
};

export default VideoList;