// src/services/content/mock.service.js
export class MockDataService {
  getVideos() {
    return [
      {
        id: 'mock-video-1',
        title: "React Tutorial для начинающих",
        description: "Изучите React с нуля за 30 минут",
        video_url: "https://www.youtube.com/watch?v=pv8jaH4Iy-c",
        thumbnail_url: "https://img.youtube.com/vi/pv8jaH4Iy-c/maxresdefault.jpg",
        duration_seconds: 360,
        views: 1500,
        telegram_username: "react_dev",
        created_at: "2024-01-15T10:30:00Z"
      },
      {
        id: 'mock-video-2',
        title: "JavaScript основы за 1 час",
        description: "Все что нужно знать о JavaScript",
        video_url: "https://www.youtube.com/watch?v=KUkHhVYv3jU",
        thumbnail_url: "https://img.youtube.com/vi/KUkHhVYv3jU/maxresdefault.jpg",
        duration_seconds: 3485,
        views: 1200000,
        telegram_username: "js_master",
        created_at: "2024-01-10T14:20:00Z"
      }
    ];
  }

  getShorts() {
    return [
      {
        id: 'mock-short-1',
        title: "Быстрый лайфхак по React",
        video_url: "https://www.youtube.com/shorts/EGIevh6f_2s",
        thumbnail_url: "https://img.youtube.com/vi/EGIevh6f_2s/maxresdefault.jpg",
        duration_seconds: 30,
        views: 2500000,
        telegram_username: "react_tips",
        created_at: "2024-01-16T08:15:00Z"
      },
      {
        id: 'mock-short-2',
        title: "Секреты JavaScript за 30 секунд",
        video_url: "https://www.youtube.com/shorts/zlDYypyk7Nk",
        thumbnail_url: "https://img.youtube.com/vi/zlDYypyk7Nk/maxresdefault.jpg",
        duration_seconds: 45,
        views: 1800000,
        telegram_username: "js_guru",
        created_at: "2024-01-14T16:45:00Z"
      }
    ];
  }
}

export const mockDataService = new MockDataService();