import { Router } from "express";
import {
  deleteUser,
  getMe,
  getUser,
  getUsers,
  getUsersWorks,
  login,
  register,
  resetPassword,
  update,
  updateByAdmin,
  updateTeachersByHemis,
  writeTeacherToDB,
  writeTeachersToDB,
} from "../controllers/auth";
import checkAuth from "../middlewares/checkAuth";
import { registerValidation } from "../validations/auth";
import handleValidationErrors from "../middlewares/handleValidationErrors";
import checkPermission from "../middlewares/checkPermission";

const router = new Router();

router.post(
  "/register",
  registerValidation,
  handleValidationErrors,
  checkAuth,
  checkPermission(["admin"]),
  register
);
router.post("/login", login);
router.get("/me", checkAuth, getMe);
router.patch("/update", checkAuth, update);
router.patch(
  "/update/:id",
  checkAuth,
  checkPermission(["admin"]),
  updateByAdmin
);
router.delete(
  "/delete/:id",
  checkAuth,
  checkPermission(["admin", "personnel"]),
  deleteUser
);
router.post("/reset", checkAuth, resetPassword);
router.get(
  "/users",
  checkAuth,
  checkPermission(["admin", "assessor"]),
  getUsers
);
router.get("/writeUsers", writeTeachersToDB);
router.get(
  "/users-works",
  checkAuth,
  checkPermission([
    "admin",
    "director",
    "manager",
    "faculty_manager",
    "chair_manager",
    "personnel",
  ]),
  getUsersWorks
);
router.get(
  "/users/:id",
  checkAuth,
  checkPermission([
    "admin",
    "director",
    "manager",
    "faculty_manager",
    "chair_manager",
  ]),
  getUser
);
router.post(
  "/teacher",
  checkAuth,
  checkPermission(["admin", "personnel"]),
  writeTeacherToDB
);
router.post(
  "/updateTeacherByHemis",
  checkAuth,
  checkPermission(["admin"]),
  updateTeachersByHemis
);

export default router;
