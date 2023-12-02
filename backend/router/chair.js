import { Router } from "express";

import checkAuth from "../middlewares/checkAuth";
import {
  createChair,
  deleteChair,
  getChairs,
  getOneChair,
  updateChair,
} from "../controllers/chair";

const router = new Router();

router.post("/", checkAuth, createChair);
router.get("/", getChairs);
router.get("/:id", checkAuth, getOneChair);
router.delete("/:id", checkAuth, deleteChair);
router.patch("/:id", checkAuth, updateChair);

export default router;
