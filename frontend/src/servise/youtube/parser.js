// src/services/youtube/parser.js
import { CONTENT_TYPES, YOUTUBE_REGEX } from '../config/constants.js';

export class YouTubeParser {
  // Убираем static и делаем методы экземпляра
  getContentType(url) {
    if (!url) return null;
    
    if (url.includes('/shorts/') || YOUTUBE_REGEX.SHORTS.test(url)) {
      return CONTENT_TYPES.SHORTS;
    }
    
    if (url.includes('youtube.com') || url.includes('youtu.be')) {
      return CONTENT_TYPES.VIDEO;
    }
    
    return null;
  }

  extractVideoId(url) {
    if (!url) return null;
    
    const patterns = [
      YOUTUBE_REGEX.STANDARD,
      YOUTUBE_REGEX.SHORTS,
      /youtu\.be\/([^"&?\/\s]{11})/
    ];
    
    for (const pattern of patterns) {
      const match = url.match(pattern);
      if (match && match[1]) {
        return match[1];
      }
    }
    
    return null;
  }

  isValidYouTubeUrl(url) {
    return this.extractVideoId(url) !== null;
  }

  normalizeUrl(url) {
    const videoId = this.extractVideoId(url);
    if (!videoId) return url;
    
    const contentType = this.getContentType(url);
    if (contentType === CONTENT_TYPES.SHORTS) {
      return `https://www.youtube.com/shorts/${videoId}`;
    } else {
      return `https://www.youtube.com/watch?v=${videoId}`;
    }
  }
}

export const youtubeParser = new YouTubeParser();