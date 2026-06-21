/// <reference types="vite/client" />

const rawUrl = import.meta.env.VITE_API_URL || 'http://localhost:3001';

// Remove trailing slash if present to ensure clean URL concatenation
export const API_URL = rawUrl.endsWith('/') ? rawUrl.slice(0, -1) : rawUrl;
