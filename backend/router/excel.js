import { Router } from "express";

import checkAuth from "../middlewares/checkAuth";
import { exportFile } from "../controllers/excel";
import checkPermission from "../middlewares/checkPermission";

const router = new Router();

router.get(
  "/",
  checkAuth,
  checkPermission([
    "admin",
    "director",
    "manager",
    "faculty_manager",
    "chair_manager",
  ]),
  exportFile
);

export default router;
