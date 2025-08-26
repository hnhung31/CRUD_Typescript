// File: src/server.ts
import express, { Application } from 'express';
import bodyParser from 'body-parser';
import dotenv from 'dotenv';
import configViewEngine from './config/viewEngine';
import initWebRoutes from './route/web';
import { connectDB } from './config/connectDB';

dotenv.config();

const app: Application = express();
const port = process.env.PORT || 8080;

// Middleware để xử lý body của request
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.json()); // Dành cho các request gửi lên dạng JSON
app.use(express.urlencoded({ extended: true })); 
// Cấu hình view engine
configViewEngine(app);

// Khởi tạo các routes
initWebRoutes(app);

// Kết nối database
connectDB();

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});