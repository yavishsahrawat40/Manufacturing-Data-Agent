import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:5000/api',
});

export const sendMessage = async (message, history = []) => {
  try {
    const response = await api.post('/chat', { message, history });
    return response.data.response;
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
};

export const sendFeedback = async (query, response) => {
  try {
    await api.post('/feedback', { query, response });
  } catch (error) {
    console.error('Feedback Error:', error);
  }
};

export default api;
