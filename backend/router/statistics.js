import { Router } from "express";
import {
  getStatistics,
  resetStats,
  setAssess,
  setStatistics,
  updateStatsByWorks,
} from "../controllers/statistics";
import checkAuth from "../middlewares/checkAuth";
import checkPermission from "../middlewares/checkPermission";
import deadline from "../middlewares/deadline";

const router = new Router();

router.get("/", checkAuth, getStatistics);
router.patch(
  "/:id",
  checkAuth,
  deadline,
  checkPermission(["assessor"]),
  setAssess
);
router.post("/", checkAuth, checkPermission(["admin"]), setStatistics);
router.post(
  "/update",
  checkAuth,
  checkPermission(["admin"]),
  updateStatsByWorks
);
router.post("/reset", checkAuth, checkPermission(["admin"]), resetStats);

export default router;
