import express from 'express';
import mongoose from 'mongoose';
import morgan from 'morgan';
import bodyParser from 'body-parser';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';

import userRoutes from './routes/userRoutes.js';
import ItemRoutes from './routes/ItemRoutes.js';
import uploadRoute from './routes/uploadRoute.js';

dotenv.config();
const app = express();
const port = process.env.PORT || 4000;
const db = process.env.DB;

// Middlewares
app.use(express.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(cookieParser());
app.use(morgan('dev'));

app.use(
  cors({
    origin: 'http://localhost:3000',
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    credentials: true,
  })
);

// Serve uploads (static)
app.use('/uploads', express.static(path.join(process.cwd(), 'uploads')));

app.use('/users', userRoutes);
app.use('/items', ItemRoutes);
app.use('/upload', uploadRoute);

app.get('/', (req, res) => res.send('Backend running with LOCAL storage'));

// Connect to MongoDB
mongoose
  .connect(db)
  .then(() => {
    console.log('Connected to LOCAL MongoDB');
    app.listen(port, () => console.log(`Server running on port ${port}`));
  })
  .catch((err) => console.error('MongoDB Error:', err));

export default app;
