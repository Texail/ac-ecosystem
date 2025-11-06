// src/context/VideoContext.jsx
import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { fetchVideos, fetchShorts } from '../servise/api';

// Actions
const ACTION_TYPES = {
  SET_LOADING: 'SET_LOADING',
  SET_VIDEOS: 'SET_VIDEOS',
  SET_SHORTS: 'SET_SHORTS',
  SET_ERROR: 'SET_ERROR',
  ADD_VIDEO: 'ADD_VIDEO',
  ADD_SHORT: 'ADD_SHORT'
};

// Reducer
const videoReducer = (state, action) => {
  switch (action.type) {
    case ACTION_TYPES.SET_LOADING:
      return { ...state, loading: action.payload };
    
    case ACTION_TYPES.SET_VIDEOS:
      return { ...state, videos: action.payload, error: null };
    
    case ACTION_TYPES.SET_SHORTS:
      return { ...state, shorts: action.payload, error: null };
    
    case ACTION_TYPES.SET_ERROR:
      return { ...state, error: action.payload, loading: false };
    
    case ACTION_TYPES.ADD_VIDEO:
      return { ...state, videos: [...state.videos, action.payload] };
    
    case ACTION_TYPES.ADD_SHORT:
      return { ...state, shorts: [...state.shorts, action.payload] };
    
    default:
      return state;
  }
};

const initialState = {
  videos: [],
  shorts: [],
  loading: true,
  error: null
};

const VideoContext = createContext();

export const VideoProvider = ({ children }) => {
  const [state, dispatch] = useReducer(videoReducer, initialState);

  const loadData = async () => {
    try {
      dispatch({ type: ACTION_TYPES.SET_LOADING, payload: true });
      
      const [videos, shorts] = await Promise.all([
        fetchVideos(),
        fetchShorts()
      ]);
      
      dispatch({ type: ACTION_TYPES.SET_VIDEOS, payload: videos });
      dispatch({ type: ACTION_TYPES.SET_SHORTS, payload: shorts });
      
    } catch (error) {
      dispatch({ type: ACTION_TYPES.SET_ERROR, payload: error.message });
    }
  };

  const addVideo = (video) => {
    dispatch({ type: ACTION_TYPES.ADD_VIDEO, payload: video });
  };

  const addShort = (short) => {
    dispatch({ type: ACTION_TYPES.ADD_SHORT, payload: short });
  };

  useEffect(() => {
    loadData();
  }, []);

  const value = {
    ...state,
    refreshData: loadData,
    addVideo,
    addShort
  };

  return (
    <VideoContext.Provider value={value}>
      {children}
    </VideoContext.Provider>
  );
};

export const useVideo = () => {
  const context = useContext(VideoContext);
  if (!context) {
    throw new Error('useVideo must be used within a VideoProvider');
  }
  return context;
};