// src/pages/VideosPage/VideosPage.jsx
import React from 'react';
import { useVideo } from '../../context/VideoContext';
import VideoList from '../../components/video/VideoList/VideoList';
import styles from './VideosPage.module.css';

const VideosPage = () => {
  const { videos, loading, error } = useVideo();

  const handleVideoClick = (video) => {
    window.open(video.video_url, '_blank');
  };

  return (
    <div className={styles.videosPage}>
      <header className={styles.header}>
        <h1 className={styles.title}>Long videos</h1>
        <p className={styles.subtitle}>
          {loading ? 'Loading videos...' : `${videos.length} videos`}
        </p>
      </header>

      <main className={styles.main}>
        <VideoList
          videos={videos}
          loading={loading}
          error={error}
          onVideoClick={handleVideoClick}
          layout="grid"
          cardSize="medium"
          emptyMessage="No videos available"
        />
      </main>
    </div>
  );
};

export default VideosPage;