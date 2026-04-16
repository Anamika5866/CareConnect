import express from "express";
import { registerUser ,loginUser, getProfile, updateProfile, bookAppointment, listAppointment} from "../controllers/userController.js";
import authuser from "../middleware/authuser.js";
import upload from "../middleware/multer.js";

const userRouter=express.Router();

userRouter.post('/register',registerUser)
userRouter.post('/login',loginUser)
userRouter.get('/getProfile',authuser,getProfile)
userRouter.post('/updateProfile',upload.single('image'),authuser,updateProfile)
userRouter.post('/bookAppointment',authuser,bookAppointment)
userRouter.get('/appointments',authuser,listAppointment)

export default userRouter