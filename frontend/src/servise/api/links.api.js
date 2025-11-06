// src/services/api/links.api.js
import ApiClient from './base.js';
import { CONFIG, IS_TEST_MODE } from '../config/api.config.js';

class LinksApi {
  constructor() {
    const config = CONFIG.LINKS;
    this.client = new ApiClient({ headers: config.headers });
    this.baseURL = config.baseURL;
    this.endpoint = config.endpoint;
  }

  async getLinks() {
    try {
      const url = `${this.baseURL}${this.endpoint}`;
      const data = await this.client.get(url);
      
      // JSONBin возвращает данные в поле "record"
      return IS_TEST_MODE ? data.record : data;
      
    } catch (error) {
      console.error('Links API Error:', error);
      throw new Error(`Failed to fetch links: ${error.message}`);
    }
  }
}

export const linksApi = new LinksApi();