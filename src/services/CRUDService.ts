// File: src/services/CRUDService.ts (PHIÊN BẢN SỬA LỖI)

import bcrypt from 'bcryptjs';
import db from '../models/index';
import { UserAttributes, UserCreationAttributes } from '../models/user';

const salt: string = bcrypt.genSaltSync(10);

// Định nghĩa một DTO (Data Transfer Object) để đại diện cho dữ liệu thô từ form
// Nơi mà gender có thể là chuỗi '0' hoặc '1'
interface UserInputDTO extends Omit<UserCreationAttributes, 'gender'> {
    gender: string;
}

const hashUserPassword = (password: string): Promise<string> => {
    return new Promise(async (resolve, reject) => {
        try {
            const hashPassword = await bcrypt.hashSync(password, salt);
            resolve(hashPassword);
        } catch (e) {
            reject(e);
        }
    });
}

const createNewUser = (data: UserInputDTO): Promise<string> => {
    return new Promise(async (resolve, reject) => {
        try {
            if (!data.password) {
                throw new Error("Password is required");
            }
            const hashPasswordFromBcrypt = await hashUserPassword(data.password);
            
            await db.User.create({
                email: data.email,
                password: hashPasswordFromBcrypt,
                firstName: data.firstName,
                lastName: data.lastName,
                address: data.address,
                phoneNumber: data.phoneNumber,
                gender: data.gender === '1' ? true : false,
                roleId: data.roleId,            });
            resolve('OK create a new user successful');
        } catch (e) {
            reject(e);
        }
    });
}

const getAllUser = (): Promise<UserAttributes[]> => {
    return new Promise(async (resolve, reject) => {
        try {
            const users: UserAttributes[] = await db.User.findAll({
                raw: true,
                attributes: {
                    exclude: ['password'] // Không lấy mật khẩu khi get all
                }
            });
            resolve(users);
        } catch (e) {
            reject(e);
        }
    });
}

const getUserInfoById = (userId: number | string): Promise<UserAttributes | null> => {
    return new Promise(async (resolve, reject) => {
        try {
            const user = await db.User.findOne({
                where: { id: userId },
                raw: true,
                attributes: {
                    exclude: ['password'] // Không lấy mật khẩu
                }
            });
            resolve(user);
        } catch (e) {
            reject(e);
        }
    });
}

const updateUser = (data: UserInputDTO & { id: number }): Promise<UserAttributes[] | null> => {
    return new Promise(async (resolve, reject) => {
        try {
            const user = await db.User.findOne({
                where: { id: data.id }
            });

            if (user) {
                user.firstName = data.firstName;
                user.lastName = data.lastName;
                user.address = data.address;
                user.phoneNumber = data.phoneNumber;
                user.gender = data.gender === '1' ? true : false; // Xử lý chuyển đổi
                user.roleId = data.roleId;

                await user.save();
                const allUsers = await getAllUser(); // Gọi lại hàm getAllUser để không lặp code
                resolve(allUsers);
            } else {
                resolve(null);
            }
        } catch (e) {
            reject(e);
        }
    });
}

const deleteUserById = (userId: number | string): Promise<void> => {
    return new Promise(async (resolve, reject) => {
        try {
            await db.User.destroy({
                where: { id: userId }
            });
            resolve();
        } catch (e) {
            reject(e);
        }
    });
}

export default {
    createNewUser,
    getAllUser,
    getUserInfoById,
    updateUser,
    deleteUserById
};