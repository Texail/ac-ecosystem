// src/App.jsx
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { VideoProvider } from './context/VideoContext';
import Navbar from './components/common/Navbar/Navbar';
import VideosPage from './pages/VideosPage/VideosPage';
import ShortsPage from './pages/ShortsPage/ShortsPage';
import { ROUTES } from './utils/constants';
import './styles/globals.css';

function App() {
  return (
    <VideoProvider>
      <div className="app">
        <Navbar />
        <main className="app-main">
          <Routes>
            <Route path={ROUTES.VIDEOS} element={<VideosPage />} />
            <Route path={ROUTES.SHORTS} element={<ShortsPage />} />
            {/* Легко добавить новые маршруты */}
          </Routes>
        </main>
      </div>
    </VideoProvider>
  );
}

export default App;