import express from 'express';  /* hum yaha pe require nahi balki import export use karenge and yeh by package.json mein type:module karne k baad hota hai */
import cors from 'cors';
import authRoutes from './routes/authRoutes.js';
import cookieParser from 'cookie-parser'


const app = express(); /* instance created */

app.use(cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true,
}))

app.use(express.json());
app.use(cookieParser());

app.use('/api/auth', authRoutes);

/* module.exports = app; */
export default app;