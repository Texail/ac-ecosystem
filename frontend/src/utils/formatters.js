// src/utils/formatters.js
export const formatDuration = (seconds) => {
  if (!seconds) return '0:00';
  
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
};

export const formatViews = (views) => {
  if (!views) return '0';
  
  if (views >= 1000000) {
    return `${(views / 1000000).toFixed(1)}M`;
  } else if (views >= 1000) {
    return `${(views / 1000).toFixed(1)}K`;
  }
  return views.toString();
};

export const formatDate = (dateString) => {
  try {
    return new Date(dateString).toLocaleDateString('ru-RU');
  } catch {
    return 'Unknown date';
  }
};

export const getYouTubeThumbnail = (videoId, quality = 'maxresdefault') => {
  if (!videoId) return '';
  return `https://img.youtube.com/vi/${videoId}/${quality}.jpg`;
};