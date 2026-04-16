import express from "express";
import { addDoctor, allDoctors, loginAdmin } from "../controllers/adminController.js";
import upload from "../middleware/multer.js";
import authadmin from "../middleware/authadmin.js";
import { changeAvailability } from "../controllers/doctorController.js";


const adminRouter=express.Router();

adminRouter.post('/addDoctor',authadmin,upload.single('image'),addDoctor)
adminRouter.post('/login',loginAdmin)
adminRouter.get('/allDoctors',authadmin,allDoctors)
adminRouter.post('/changeAvailability',authadmin,changeAvailability)

export default adminRouter