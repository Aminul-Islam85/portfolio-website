import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import dotenv from 'dotenv';
import authRoutes from './routes/auth.js';
import projectRoutes from './routes/projects.js';

dotenv.config();

const app = express();
app.use(cors());
app.use(cookieParser());
app.use(express.json());

// API routes
// ✅ Register API routes first
app.use('/api/auth', authRoutes);
app.use('/api/projects', projectRoutes);

// ❌ Then the 404 handler LAST — after all valid routes
app.use((req, res) => {
    res.status(404).json({ error: `No route found for ${req.method} ${req.originalUrl}` });
});

const PORT = process.env.PORT || 5000;

mongoose
    .connect(process.env.MONGO_URI)
    .then(() => {
        console.log('✅ MongoDB connected');
        app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
    })
    .catch((err) => {
        console.error('❌ MongoDB connection failed:', err.message);
    });
