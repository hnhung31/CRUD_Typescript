// File: src/models/index.ts

import { Sequelize } from 'sequelize';
import fs from 'fs';
import path from 'path';

// Lấy thông tin cấu hình từ config.json
const env = process.env.NODE_ENV || 'development';
const config = require(__dirname + '/../config/config.json')[env];

// Khởi tạo Sequelize instance
const sequelize = new Sequelize(config.database, config.username, config.password, config);

const db: any = {};

// Đọc tất cả các file trong thư mục models hiện tại
fs.readdirSync(__dirname)
  .filter(file => {
    // Lọc ra các file model (.ts, không phải file index.ts này và không phải file map)
    return (file.indexOf('.') !== 0) && (file !== path.basename(__filename)) && (file.slice(-3) === '.ts');
  })
  .forEach(file => {
    // Import từng model và thêm vào đối tượng db
    const model = require(path.join(__dirname, file)).default; // .default vì chúng ta dùng export default trong file model
    db[model.name] = model;
  });

// Thiết lập mối quan hệ giữa các model nếu có
Object.keys(db).forEach(modelName => {
  if (db[modelName].associate) {
    db[modelName].associate(db);
  }
});

db.sequelize = sequelize;
db.Sequelize = Sequelize;

export default db;