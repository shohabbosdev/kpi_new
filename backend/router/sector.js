const { Router } = require("express");

const checkAuth = require("../middlewares/checkAuth.js");
const {
  createSector,
  deleteSector,
  getOneSector,
  getSectors,
  updateSector,
} = require("../controllers/sector.js");

const router = new Router();

router.post("/", checkAuth, createSector);
router.get("/", getSectors);
router.get("/:id", checkAuth, getOneSector);
router.delete("/:id", checkAuth, deleteSector);
router.patch("/:id", checkAuth, updateSector);

module.exports = router;