import express from 'express';  /* hum yaha pe require nahi balki import export use karenge and yeh by package.json mein type:module karne k baad hota hai */
import cors from 'cors';


const app = express(); /* instance created */

app.use(cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173"
}))

app.use(express.json());

// Health Check API
app.get("/api/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Jobify API is running successfully"
    });
});

/* module.exports = app; */
export default app;