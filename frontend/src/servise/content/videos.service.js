// src/services/content/videos.service.js
import { linksApi } from '../api/index.js';
import { youtubeParser, thumbnailService } from '../youtube/index.js';
import { CONTENT_TYPES } from '../config/constants.js';
import { mockDataService } from './mock.service.js';

export class VideosService {
  constructor() {
    this.cache = new Map();
  }

  async fetchVideos() {
    try {
      console.log('📹 Fetching videos from API...');
      
      const links = await linksApi.getLinks();
      console.log('🔗 Raw links:', links);
      
      const videos = this.processLinks(links, CONTENT_TYPES.VIDEO);
      console.log('🎬 Processed videos:', videos);
      
      this.cache.set('videos', videos);
      return videos;
      
    } catch (error) {
      console.error('❌ Error fetching videos:', error);
      console.log('🔄 Falling back to mock data...');
      return this.getMockVideos();
    }
  }

  processLinks(links, contentType) {
    if (!links || !Array.isArray(links)) {
      return this.getMockVideos();
    }
    
    const filteredLinks = links.filter(url => 
      url && youtubeParser.getContentType(url) === contentType
    );
    
    return filteredLinks.map((url, index) => {
      const videoId = youtubeParser.extractVideoId(url);
      
      return {
        id: `video-${index + 1}-${Date.now()}`,
        title: this.generateTitle(url, contentType, index),
        description: this.generateDescription(url),
        video_url: youtubeParser.normalizeUrl(url),
        thumbnail_url: thumbnailService.generateUrl(videoId),
        duration_seconds: this.generateRandomDuration(contentType),
        views: this.generateRandomViews(contentType),
        telegram_username: this.generateUsername(),
        created_at: new Date().toISOString(),
        video_id: videoId,
        source_url: url
      };
    });
  }

  generateTitle(url, contentType, index) {
    const videoId = youtubeParser.extractVideoId(url);
    const type = contentType === CONTENT_TYPES.VIDEO ? 'Video' : 'Short';
    return `${type} ${index + 1} - ${videoId || 'YouTube'}`;
  }

  generateDescription(url) {
    const videoId = youtubeParser.extractVideoId(url);
    return `Watch this YouTube video (ID: ${videoId})`;
  }

  generateRandomDuration(contentType) {
    if (contentType === CONTENT_TYPES.SHORTS) {
      return Math.floor(Math.random() * 30) + 15;
    }
    return Math.floor(Math.random() * 600) + 60;
  }

  generateRandomViews(contentType) {
    if (contentType === CONTENT_TYPES.SHORTS) {
      return Math.floor(Math.random() * 5000000) + 100000;
    }
    return Math.floor(Math.random() * 1000000) + 1000;
  }

  generateUsername() {
    const usernames = ['john_doe', 'alice_smith', 'tech_guru', 'video_lover', 'content_creator'];
    return usernames[Math.floor(Math.random() * usernames.length)];
  }

  getMockVideos() {
    return mockDataService.getVideos();
  }

  getCachedVideos() {
    return this.cache.get('videos') || [];
  }

  clearCache() {
    this.cache.clear();
  }
}

export const videosService = new VideosService();