import express from 'express'
import dotenv from 'dotenv';
import cookieParser from 'cookie-parser';
import cors from 'cors';

import CustomError from './utils/customError.js';

import authRouters from './routes/auth.routers.js';
import config from './config/index.js';
import errorHandler from './controller/error.controllers.js';

dotenv.config();



const app = express();


app.use(express.json({ limit: '10mb' }));
app.use(cookieParser({ limit: '10mb', extended: true }));

app.use(cors({
  origin: config.cors.origin,
  credentials: config.cors.credentials,
  methods: config.cors.methods,
  allowedHeaders: ['Content-Type', 'Authorization'],
}))


app.use(`${config.api.prefix}${config.api.route.auth}`, authRouters);

app.use("/api/test", (req, res) => {
  res.status(200).json({
    message: "Backend Connected 🚀",
  });
});






app.use((req, res, next) => {

  const err = new CustomError(`can't find this route ${req.originalUrl} on server`, 404);

  next(err)
})



app.use(errorHandler)




export default app;
