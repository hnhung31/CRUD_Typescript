import { Request, Response } from 'express';
import db from '../models/index';
import CRUDService from '../services/CRUDService';
import { UserAttributes } from '../models/user'; // Giả sử bạn có định nghĩa models

const getHomePage = async (req: Request, res: Response): Promise<void> => {
    try {
        const data: UserAttributes[] = await db.User.findAll();
        res.render('homepage.ejs', {
            data: data
        });
    } catch (e) {
        console.log(e);
        res.status(500).send('Internal Server Error');
    }
}

const getAboutPage = (req: Request, res: Response): void => {
    res.render('test/about.ejs');
}

const getCRUD = (req: Request, res: Response): void => {
    res.render('crud.ejs');
}

const getFindAllCrud = async (req: Request, res: Response): Promise<void> => {
    try {
        const data = await CRUDService.getAllUser();
        res.render('users/findAllUser.ejs', {
            dataList: data
        });
    } catch (e) {
        console.log(e);
        res.status(500).send('Internal Server Error');
    }
}

const postCRUD = async (req: Request, res: Response): Promise<void> => {
    try {
        const message = await CRUDService.createNewUser(req.body);
        console.log(message);
        res.redirect('/get-crud');
    } catch (e) {
        console.log(e);
        res.status(500).send('Failed to create user');
    }
}

const getEditCRUD = async (req: Request, res: Response): Promise<void> => {
    const userId = req.query.id as string;
    if (userId) {
        try {
            const userData = await CRUDService.getUserInfoById(userId);
            if (userData) {
                res.render('users/updateUser.ejs', {
                    data: userData
                });
            } else {
                res.send('User not found');
            }
        } catch (e) {
            console.log(e);
            res.status(500).send('Internal Server Error');
        }
    } else {
        res.send('User ID is missing');
    }
}

const putCRUD = async (req: Request, res: Response): Promise<void> => {
    try {
        const data = req.body;
        await CRUDService.updateUser(data);
        res.redirect('/get-crud');
    } catch (e) {
        console.log(e);
        res.status(500).send('Failed to update user');
    }
}

const deleteCRUD = async (req: Request, res: Response): Promise<void> => {
    const id = req.query.id as string;
    if (id) {
        try {
            await CRUDService.deleteUserById(id);
            res.redirect('/get-crud');
        } catch (e) {
            console.log(e);
            res.status(500).send('Failed to delete user');
        }
    } else {
        res.send('User not found or ID is missing');
    }
}

export default {
    getHomePage,
    getAboutPage,
    getCRUD,
    postCRUD,
    getFindAllCrud,
    getEditCRUD,
    putCRUD,
    deleteCRUD,
};