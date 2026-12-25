import express from 'express';  /* hum yaha pe require nahi balki import export use karenge and yeh by package.json mein type:module karne k baad hota hai */
import cors from 'cors';
import authRoutes from './routes/authRoutes.js';
import cookieParser from 'cookie-parser';
import jobRoutes from './routes/jobRoutes.js';
import applicationRoutes from './routes/applicationRoutes.js'
import userRoutes from './routes/userRoutes.js'
import errorMiddleware from './middleware/errorMiddleware.js';


const app = express(); /* instance created */

app.use(cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true,
}))

app.use(express.json());
app.use(cookieParser());

app.use('/api/auth', authRoutes);
app.use('/api/jobs', jobRoutes);
app.use('/api/applications', applicationRoutes);
app.use('/api/users', userRoutes);


/* Global Error Handling Middleware */
app.use(errorMiddleware);


/* module.exports = app; */
export default app;