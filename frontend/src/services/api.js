import axios from 'axios';
import dotenv from 'dotenv';

const api = axios.create({
  baseURL: process.env.BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

export default api;
