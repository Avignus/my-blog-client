import axios from 'axios';

const apiClient = axios.create({
  baseURL: 'http://localhost:3000/api/v1',
  headers: {
    'Content-Type': 'application/json',
    // In a real app, you'd get this from localStorage or a Context
    'Authorization': 'Bearer secret-token-123' 
  }
});

export const getArticles = async () => {
  const response = await apiClient.get('/articles');
  return response.data;
};

export const createArticle = async (articleData) => {
  const response = await apiClient.post('/articles', { article: articleData });
  return response.data;
};
