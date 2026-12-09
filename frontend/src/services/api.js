import axios from 'axios';

/* Create a reusable Axios instance */
const API = axios.create({
    baseURL: 'http://localhost:3000/api',
    withCredentials: true,  /* Send and receive authentication cookies */
    headers: {
        'Content-Type': 'application/json',
    },
});

export default API;