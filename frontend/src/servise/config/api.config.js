// src/services/config/api.config.js
// Режимы работы
export const API_MODE = {
  TEST: 'test',
  LOCAL: 'local',
  MOCK: 'mock'
};

// Текущий режим - ИЗМЕНИТЕ ЗДЕСЬ!
export const CURRENT_MODE = API_MODE.LOCAL; // ← ИЗМЕНИТЕ НА TEST

// Конфигурация для каждого режима
export const API_CONFIGS = {
  [API_MODE.TEST]: {
    USERS: {
      baseURL: 'https://api.jsonbin.io/v3/b',
      endpoint: '/68f2932dd0ea881f40a89017/latest',
      headers: {
        'X-Master-Key': '$2a$10$gFwOLe84GL/e4r6KLbkhG.eLs2.oGEuDOBDMeoW0CmsKcUs9u7ilC'
      }
    },
    LINKS: {
      baseURL: 'https://api.jsonbin.io/v3/b',
      endpoint: '/68f29320d0ea881f40a89004/latest',
      headers: {
        'X-Master-Key': '$2a$10$gFwOLe84GL/e4r6KLbkhG.eLs2.oGEuDOBDMeoW0CmsKcUs9u7ilC'
      }
    }
  },
  
  [API_MODE.LOCAL]: {
    USERS: {
      baseURL: 'http://localhost:8800',
      endpoint: '/users/get-users',
      headers: {
        'Accept': 'application/json'
      }
    },
    LINKS: {
      baseURL: 'http://localhost:8000',
      endpoint: '/links/get-links',
      headers: {
        'Accept': 'application/json'
      }
    }
  },
  
  [API_MODE.MOCK]: {
    USERS: {
      baseURL: '',
      endpoint: '',
      headers: {}
    },
    LINKS: {
      baseURL: '',
      endpoint: '',
      headers: {}
    }
  }
};

// Текущая конфигурация
export const CONFIG = API_CONFIGS[CURRENT_MODE];
export const IS_TEST_MODE = CURRENT_MODE === API_MODE.TEST;
export const IS_LOCAL_MODE = CURRENT_MODE === API_MODE.LOCAL;
export const IS_MOCK_MODE = CURRENT_MODE === API_MODE.MOCK;