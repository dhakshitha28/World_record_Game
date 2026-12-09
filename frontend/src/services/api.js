const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api';

async function request(path, options = {}) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 5000);

  try {
    const response = await fetch(`${API_BASE_URL}${path}`, {
      headers: {
        'Content-Type': 'application/json',
        ...(options.headers || {}),
      },
      signal: controller.signal,
      ...options,
    });

    const text = await response.text();
    const data = text ? JSON.parse(text) : null;

    if (!response.ok) {
      const msg = (data && (data.message || data.error)) || `Request failed (${response.status})`;
      throw new Error(msg);
    }
    return data;
  } catch (err) {
    if (err.name === 'AbortError') {
      throw new Error('Backend server timeout — continuing in offline simulation mode.');
    }
    throw err;
  } finally {
    clearTimeout(timeout);
  }
}

export const gameApi = {
  register(payload) {
    return request('/auth/register', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },

  login(payload) {
    return request('/auth/login', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },

  getPlayer(id) {
    return request(`/players/${id}`);
  },

  saveProgress(payload) {
    return request('/game/save-progress', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },

  getProgress(playerId) {
    return request(`/game/progress/${playerId}`);
  },

  completeLevel(payload) {
    return request('/game/complete-level', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },

  getLeaderboard() {
    return request('/leaderboard');
  },

  getTopLeaderboard() {
    return request('/leaderboard/top');
  },
};

export default gameApi;
