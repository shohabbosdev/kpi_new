import { Router } from "express";

import checkAuth from "../middlewares/checkAuth";
import {
  createFaculty,
  deleteFaculty,
  getFaculties,
  getOneFaculty,
  updateFaculty,
} from "../controllers/faculty";

const router = new Router();

router.post("/", checkAuth, createFaculty);
router.get("/", checkAuth, getFaculties);
router.get("/:id", checkAuth, getOneFaculty);
router.delete("/:id", checkAuth, deleteFaculty);
router.patch("/:id", checkAuth, updateFaculty);

export default router;
