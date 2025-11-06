// src/services/youtube/thumbnails.js
import { THUMBNAIL_QUALITIES } from '../config/constants.js';

export class ThumbnailService {
  // Убираем static
  generateUrl(videoId, quality = THUMBNAIL_QUALITIES.DEFAULT) {
    if (!videoId) return '';
    return `https://img.youtube.com/vi/${videoId}/${quality}.jpg`;
  }

  getAllThumbnails(videoId) {
    if (!videoId) return {};
    
    return {
      maxres: this.generateUrl(videoId, THUMBNAIL_QUALITIES.DEFAULT),
      high: this.generateUrl(videoId, THUMBNAIL_QUALITIES.HIGH),
      medium: this.generateUrl(videoId, THUMBNAIL_QUALITIES.MEDIUM),
      standard: this.generateUrl(videoId, THUMBNAIL_QUALITIES.STANDARD)
    };
  }

  getFallbackThumbnail() {
    return 'https://via.placeholder.com/400x225/465F66/FFFFFF?text=No+Thumbnail';
  }
}

export const thumbnailService = new ThumbnailService();