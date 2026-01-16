import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

// routes import the endpoints for the pipeline
import healthRoutes from './routes/health';
import projectRoutes from './routes/projects';
import taskRoutes from './routes/tasks';

// env  
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// pipeline to endpoints
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// mount the endpoints with the routes imported
app.use('/health', healthRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api/tasks', taskRoutes);

// exception handling for non existing apias
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    error: 'Route not found'
  });
});

// server crashes 
app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    error: 'Internal server error'
  });
});

// listener for the pipeline
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📊 Health check available at http://localhost:${PORT}/health`);
});