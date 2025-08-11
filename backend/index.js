import express from 'express';
import http from 'http';
import cors from'cors';
import dotenv from'dotenv';
import connectDB from './config/db.js';
import quizRoutes from './routes/quizRoutes.js'; 

dotenv.config();  

const app = express();
const server = http.createServer(app);

const corsOptions = {
  origin: (origin, callback) => {
    console.log('Request Origin:', origin); // Log the origin
    if (origin === process.env.FRONTEND_URL || origin === 'http://localhost:3000' || !origin) {
      callback(null, true); // Allow the request
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  methods: ['GET', 'HEAD', 'PUT', 'PATCH', 'POST', 'DELETE'],
  credentials: true, // Allow cookies or credentials if required
};

app.use(cors(corsOptions));



app.use(express.json());


app.use("/api/quizzes", quizRoutes);

process.on('unhandledRejection', (err) => {
  console.error('Unhandled Rejection:', err.message);
  server.close(() => process.exit(1));
});

process.on('uncaughtException', (err) => {
  console.error('Uncaught Exception:', err.message);
  server.close(() => process.exit(1));
});

connectDB().then(() => {
  const PORT = process.env.PORT || 5000;
  server.listen(PORT, () => console.log(`Server running on port ${PORT}`));
});
    