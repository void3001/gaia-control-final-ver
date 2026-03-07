import axios from 'axios';

// In production (Vercel), VITE_API_URL points to the Render backend.
// In development, we fall back to '/api' which is proxied by Vite to localhost:5000.
export const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL
        ? `${import.meta.env.VITE_API_URL}/api`
        : '/api',
    withCredentials: true,
    headers: {
        'Content-Type': 'application/json',
    },
});

export default api;
