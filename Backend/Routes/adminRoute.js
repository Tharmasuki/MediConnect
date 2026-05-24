import express from "express";
import {
  addDoctor,
  adminDashboard,
  allDoctors,
  appointementCancel,
  appointmentsAdmin,
  loginAdmin,
} from "../Controllers/adminController.js";
import upload from "../Middlewares/multer.js";
import authAdmin from "../Middlewares/authAdmin.js";
import { changeAvailablity } from "../Controllers/doctorController.js";

const adminRouter = express.Router();

adminRouter.post("/add-doctor", authAdmin, upload.single("image"), addDoctor);
adminRouter.post("/login", loginAdmin);
adminRouter.post("/all-doctors", authAdmin, allDoctors);
adminRouter.post("/change-availablity", authAdmin, changeAvailablity);
adminRouter.get("/appointments", authAdmin, appointmentsAdmin);
adminRouter.post("/cancel-appointment", authAdmin, appointementCancel);
adminRouter.get("/dashboard", authAdmin, adminDashboard);

export default adminRouter;
