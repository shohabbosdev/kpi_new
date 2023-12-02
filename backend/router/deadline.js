import { Router } from "express";

import checkAuth from "../middlewares/checkAuth";
import {
  createDeadline,
  getDeadlines,
  updateDeadline,
} from "../controllers/deadline";
import checkPermission from "../middlewares/checkPermission";

const router = new Router();

router.post(
  "/",
  checkAuth,
  checkPermission(["admin", "director"]),
  createDeadline
);
router.get("/", checkAuth, getDeadlines);
router.patch(
  "/",
  checkAuth,
  checkPermission(["admin", "director"]),
  updateDeadline
);

export default router;
