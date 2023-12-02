import { Router } from "express";

import checkAuth from "../middlewares/checkAuth";
import {
  createSectorItem,
  deleteSectorItem,
  getOneSectorItem,
  getSectorItems,
  updateSectorItem,
} from "../controllers/sectorItem";

const router = new Router();

router.post("/", checkAuth, createSectorItem);
router.get("/", getSectorItems);
router.get("/:id", checkAuth, getOneSectorItem);
router.delete("/:id", checkAuth, deleteSectorItem);
router.patch("/:id", checkAuth, updateSectorItem);

export default router;
