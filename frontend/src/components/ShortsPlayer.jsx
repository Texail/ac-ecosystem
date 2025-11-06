// src/components/ShortsPlayer.jsx
import React, { useState } from 'react';
import styles from './ShortsPlayer.module.css';

const ShortsPlayer = ({ short, onClose }) => {
  const [isPlaying, setIsPlaying] = useState(true);

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <button className={styles.closeButton} onClick={onClose}>×</button>
        
        <div className={styles.shortsContainer}>
          <div className={styles.videoWrapper}>
            <iframe
              width="100%"
              height="100%"
              src={`${short.video_url}?autoplay=${isPlaying ? 1 : 0}&mute=0`}
              title={short.title}
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className={styles.video}
            ></iframe>
            
            <div className={styles.controls}>
              <button 
                className={styles.playButton}
                onClick={togglePlay}
              >
                {isPlaying ? '❚❚' : '▶'}
              </button>
            </div>
          </div>
          
          <div className={styles.videoInfo}>
            <h2 className={styles.title}>{short.title}</h2>
            <div className={styles.userInfo}>
              <span className={styles.username}>@{short.telegram_username}</span>
              <span className={styles.views}>{short.views?.toLocaleString()} просмотров</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShortsPlayer;