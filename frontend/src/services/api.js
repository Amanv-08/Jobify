import axios from 'axios';

/* Create a reusable Axios instance */
const API = axios.create({

    // Read backend URL from environment variable
    baseURL: `${import.meta.env.VITE_API_URL || 'http://localhost:3000'}/api`,

    // Send and receive authentication cookies
    withCredentials: true,

    // Maximum request waiting time
    timeout: 15000,
});

export default API;