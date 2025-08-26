// File: src/models/user.ts

import { Model, DataTypes, Optional } from 'sequelize';
// Giả sử bạn có một file cấu hình sequelize riêng và export nó ra
// Ví dụ: src/config/database.ts
import sequelize from '../config/connectDB'; 

// Interface định nghĩa các thuộc tính bắt buộc của một User
export interface UserAttributes {
  id: number;
  email: string;
  password?: string; // Password có thể không được trả về trong mọi query
  firstName: string;
  lastName: string;
  address: string;
  phoneNumber: string;
  gender: boolean;
  image: string;
  roleId: string;
  positionId: string;
}

// Interface để tạo một User mới, 'id' là tùy chọn
export interface UserCreationAttributes extends Optional<UserAttributes, 'id'> {}

class User extends Model<UserAttributes, UserCreationAttributes> implements UserAttributes {
  public id!: number;
  public email!: string;
  public password!: string;
  public firstName!: string;
  public lastName!: string;
  public address!: string;
  public phoneNumber!: string;
  public gender!: boolean;
  public image!: string;
  public roleId!: string;
  public positionId!: string;

  // Timestamps
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

User.init({
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
    },
    password: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    firstName: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    lastName: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    address: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    phoneNumber: {
        type: DataTypes.STRING,
        allowNull: true, // Cho phép null nếu không bắt buộc
    },
    gender: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
    },
    image: {
        type: DataTypes.STRING,
        allowNull: true, // Cho phép null nếu không bắt buộc
    },
    roleId: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    positionId: {
        type: DataTypes.STRING,
        allowNull: true,
    },
}, {
    tableName: 'users',
    sequelize, // Kết nối sequelize instance
});

export default User;