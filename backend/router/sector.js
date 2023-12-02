import { Router } from "express";

import checkAuth from "../middlewares/checkAuth";
import {
  createSector,
  deleteSector,
  getOneSector,
  getSectors,
  updateSector,
} from "../controllers/sector";

const router = new Router();

router.post("/", checkAuth, createSector);
router.get("/", getSectors);
router.get("/:id", checkAuth, getOneSector);
router.delete("/:id", checkAuth, deleteSector);
router.patch("/:id", checkAuth, updateSector);

export default router;
