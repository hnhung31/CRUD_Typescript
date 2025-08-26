// File: src/config/connectDB.ts

import { Sequelize } from 'sequelize';

// Khởi tạo instance của Sequelize
const sequelize = new Sequelize('node_fulltask', 'root', '123456', {
    host: 'localhost',
    dialect: 'mysql',
    logging: false
});

// Hàm để kiểm tra kết nối
const connectDB = async () => {
    try {
        await sequelize.authenticate();
        console.log('Connection has been established successfully.');
    } catch (error) {
        console.error('Unable to connect to the database:', error);
    }
};

// Export hàm connectDB dưới dạng named export
export { connectDB };

// Export instance sequelize dưới dạng default export
export default sequelize;