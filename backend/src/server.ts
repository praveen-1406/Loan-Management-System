import express, { Request, Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { connectDB } from './config/db';
import authRoutes from './routes/authRoutes';
import borrowerRoutes from './routes/borrowerRoutes';
import dashboardRoutes from './routes/dashboardRoutes';
import path from 'node:path';

dotenv.config();

// Connect to Database
connectDB();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

app.use('/uploads', express.static(path.join(__dirname, '../uploads')));  // for downloading pdf later from dashboard

// Routes
app.use('/api/auth', authRoutes)
app.use('/api/borrower', borrowerRoutes);
app.use('/api/dashboard', dashboardRoutes);
      

// Basic Route
app.get('/', (req: Request, res: Response) => {
  res.send('LMS API is running...');
});


// Start Server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
