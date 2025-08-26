// src/route/web.ts (ĐÃ SỬA LỖI)

// 1. Import thêm kiểu 'Application' từ express
import express, { Application } from "express"; 
import homeController from "../controllers/homeController";

const router = express.Router();

// 2. Thêm kiểu 'Application' cho tham số app
const initWebRoutes = (app: Application) => {
    // Sửa lại: Truy cập vào hàm getHomePage bên trong object homeController
    router.get("/", homeController.getHomePage);

    // Tương tự cho các route khác
    router.get("/about", homeController.getAboutPage);
    router.get("/crud", homeController.getCRUD);
    router.post("/post-crud", homeController.postCRUD);
    router.get("/get-crud", homeController.getFindAllCrud);
    router.get("/edit-crud", homeController.getEditCRUD);
    router.post("/put-crud", homeController.putCRUD); // Thường dùng router.put cho việc update
    router.get("/delete-crud", homeController.deleteCRUD); // Thường dùng router.delete cho việc xóa

    return app.use("/", router);
}

export default initWebRoutes;