// src/components/VideoPlayer.jsx
import React from 'react';
import styles from './VideoPlayer.module.css';

const VideoPlayer = ({ video, onClose }) => {
  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <button className={styles.closeButton} onClick={onClose}>×</button>
        
        <div className={styles.videoContainer}>
          <iframe
            width="100%"
            height="400"
            src={video.video_url}
            title={video.title}
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className={styles.video}
          ></iframe>
        </div>
        
        <div className={styles.videoInfo}>
          <h2 className={styles.videoTitle}>{video.title}</h2>
          <div className={styles.userInfo}>
            <span className={styles.username}>@{video.telegram_username}</span>
            <span className={styles.views}>{video.views?.toLocaleString()} просмотров</span>
            <span className={styles.date}>
              {new Date(video.created_at).toLocaleDateString('ru-RU')}
            </span>
          </div>
          {video.description && (
            <p className={styles.description}>{video.description}</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default VideoPlayer;