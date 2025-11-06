// src/services/config/constants.js
export const CONTENT_TYPES = {
  VIDEO: 'video',
  SHORTS: 'shorts'
};

export const YOUTUBE_REGEX = {
  STANDARD: /(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/,
  SHORTS: /youtube\.com\/shorts\/([^"&?\/\s]{11})/
};

export const THUMBNAIL_QUALITIES = {
  DEFAULT: 'maxresdefault',
  HIGH: 'hqdefault',
  MEDIUM: 'mqdefault',
  STANDARD: 'sddefault'
};