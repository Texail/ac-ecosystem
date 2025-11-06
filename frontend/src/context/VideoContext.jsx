// src/context/VideoContext.jsx
import React, { createContext, useContext, useState, useEffect } from 'react';
import { videosService, shortsService } from '../servise/content/index.js';

const VideoContext = createContext();

export const useVideo = () => {
  const context = useContext(VideoContext);
  if (!context) {
    throw new Error('useVideo must be used within a VideoProvider');
  }
  return context;
};

export const VideoProvider = ({ children }) => {
  const [videos, setVideos] = useState([]);
  const [shorts, setShorts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadData = async () => {
    try {
      setLoading(true);
      setError(null);
      
      console.log('🚀 Starting data loading...');
      
      const [videosData, shortsData] = await Promise.all([
        videosService.fetchVideos(),
        shortsService.fetchShorts()
      ]);
      
      console.log('✅ Data loaded successfully:', { 
        videos: videosData.length, 
        shorts: shortsData.length 
      });
      
      setVideos(videosData);
      setShorts(shortsData);
      
    } catch (err) {
      console.error('❌ Error in VideoContext:', err);
      setError('Failed to load data from server');
      setVideos([]);
      setShorts([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const refreshData = () => {
    videosService.clearCache();
    shortsService.clearCache();
    loadData();
  };

  const value = {
    videos,
    shorts,
    loading,
    error,
    refreshData
  };

  return (
    <VideoContext.Provider value={value}>
      {children}
    </VideoContext.Provider>
  );
};