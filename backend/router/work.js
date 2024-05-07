import { Router } from "express";

import checkAuth from "../middlewares/checkAuth";
import {
  createWork,
  deleteWork,
  getOneWork,
  getUncheckedWorksBySectors,
  getWorks,
  updateWork,
} from "../controllers/work";
import checkPermission from "../middlewares/checkPermission";
import deadline from "../middlewares/deadline";

const router = new Router();

router.post("/", checkAuth, checkPermission(["teacher"]), deadline, createWork);
router.get("/", checkAuth, getWorks);
router.get(
  "/unchecked",
  checkAuth,
  checkPermission(["admin", "director"]),
  getUncheckedWorksBySectors
);
router.get("/:id", getOneWork);
router.delete(
  "/:id",
  checkAuth,
  checkPermission(["teacher"]),
  deadline,
  deleteWork
);
router.patch(
  "/:id",
  checkAuth,
  checkPermission(["teacher"]),
  deadline,
  updateWork
);

export default router;
