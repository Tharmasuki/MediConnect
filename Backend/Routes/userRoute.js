import express from "express";
import {
  bookAppointment,
  cancelAppointement,
  getProfile,
  listAppointment,
  loginUser,
  registerUser,
  upadateProfile,
} from "../Controllers/userController.js";
import authUser from "../Middlewares/authUser.js";
import upload from "../Middlewares/multer.js";

const userRouter = express.Router();

userRouter.post("/register", registerUser);
userRouter.post("/login", loginUser);
userRouter.get("/get-profile", authUser, getProfile);
userRouter.post(
  "/update-profile",
  upload.single("image"),
  authUser,

  upadateProfile
);
userRouter.post("/book-appointment", authUser, bookAppointment);
userRouter.get("/appointments", authUser, listAppointment);
userRouter.post("/cancel-appointment", authUser, cancelAppointement);

export default userRouter;
