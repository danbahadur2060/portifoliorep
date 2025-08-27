import express from 'express';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import dotenv from 'dotenv';
import { router } from './Routes/Project.routes.js';
dotenv.config();
export const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(cors({
    origin: '*',
    credentials: true
}));
// app.use(multer().array())
app.use('/api', router);

app.get("/",(req,res)=>{
    return res.send("Backend is running")
})
