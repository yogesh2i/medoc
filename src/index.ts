import express from 'express';
import config from './config';
import { connectToDatabase } from './config/database';
import { corsMiddleware} from './middleware';

// Import routes
import indexRoutes from './routes';
import userRoutes from './routes/userRoutes';
import sampleRoutes from './routes/sampleRoutes';
import hospitalRoutes from './routes/hospitalRoutes';
import agentRoutes from './routes/agentRoutes';

const app = express();


app.use(corsMiddleware);
app.use(express.json());


app.use('/', indexRoutes);
app.use('/api/samples', sampleRoutes);
app.use('/api/hospitals', hospitalRoutes);
app.use('/api/agents', agentRoutes);


async function start() {
  try {
    await connectToDatabase(config.MONGODB_URI);
    
    app.listen(config.PORT, () => {
      console.log(`Server running on http://localhost:${config.PORT}`);
      console.log(`Database connected successfully`);
    
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
}


start();

export default app;

