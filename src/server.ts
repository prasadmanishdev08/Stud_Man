import dotenv from 'dotenv';
dotenv.config({ path: '.env.local' });
import express from 'express';
import cors from 'cors';
import leetcodeRoutes from './routes/leetcode.routes';
import githubRoutes from './routes/github.routes';
import linkedinRoutes from './routes/linkedin.routes';
import codingStatsRoutes from './routes/coding-stats.routes';
// Register the cron job

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/leetcode', leetcodeRoutes);
app.use('/api/github', githubRoutes);
app.use('/api/linkedin', linkedinRoutes);
app.use('/api/stats', codingStatsRoutes);

// Health check
app.get('/health', (req, res) => {
    res.status(200).json({ status: 'healthy', timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
    console.log(`StudMan Coding Stats Backend running on port ${PORT}`);
});
