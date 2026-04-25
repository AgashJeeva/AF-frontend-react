/**
 * Dynamic API Base URL
 * 
 * Uses window.location.hostname so it works from:
 *   - Laptop browser:  http://localhost:5173  → calls http://localhost:5000
 *   - Phone via QR:    http://172.x.x.x:5173  → calls http://172.x.x.x:5000
 * 
 * No more VITE_API_URL IP mismatches!
 */
const getApiUrl = () => {
    const hostname = window.location.hostname;
    return `http://${hostname}:5000`;
};

export const API_URL = getApiUrl();
