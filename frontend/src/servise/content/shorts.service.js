// src/services/content/shorts.service.js
import { linksApi } from '../api/index.js';
import { youtubeParser, thumbnailService } from '../youtube/index.js';
import { CONTENT_TYPES } from '../config/constants.js';
import { mockDataService } from './mock.service.js';

export class ShortsService {
  constructor() {
    this.cache = new Map();
  }

  async fetchShorts() {
    try {
      console.log('🔄 Fetching shorts from API...');
      
      const links = await linksApi.getLinks();
      console.log('🔗 Raw links:', links);
      
      const shorts = this.processLinks(links, CONTENT_TYPES.SHORTS);
      console.log('🎬 Processed shorts:', shorts);
      
      this.cache.set('shorts', shorts);
      return shorts;
      
    } catch (error) {
      console.error('❌ Error fetching shorts:', error);
      console.log('🔄 Falling back to mock data...');
      return this.getMockShorts();
    }
  }

  processLinks(links, contentType) {
    if (!links || !Array.isArray(links)) {
      return this.getMockShorts();
    }
    
    const filteredLinks = links.filter(url => 
      url && youtubeParser.getContentType(url) === contentType
    );
    
    return filteredLinks.map((url, index) => {
      const videoId = youtubeParser.extractVideoId(url);
      
      return {
        id: `short-${index + 1}-${Date.now()}`,
        title: this.generateTitle(url, contentType, index),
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
    return `Short ${index + 1} - ${videoId || 'YouTube Shorts'}`;
  }

  generateRandomDuration(contentType) {
    return Math.floor(Math.random() * 30) + 15;
  }

  generateRandomViews(contentType) {
    return Math.floor(Math.random() * 5000000) + 100000;
  }

  generateUsername() {
    const usernames = ['short_king', 'quick_clips', 'moment_catcher', 'trend_setter'];
    return usernames[Math.floor(Math.random() * usernames.length)];
  }

  getMockShorts() {
    return mockDataService.getShorts();
  }

  getCachedShorts() {
    return this.cache.get('shorts') || [];
  }

  clearCache() {
    this.cache.clear();
  }
}

export const shortsService = new ShortsService();