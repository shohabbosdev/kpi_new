const { Router } = require("express");

const checkAuth = require("../middlewares/checkAuth.js");
const {
  createSectorItem,
  deleteSectorItem,
  getOneSectorItem,
  getSectorItems,
  updateSectorItem,
} = require("../controllers/sectorItem.js");

const router = new Router();

router.post("/", checkAuth, createSectorItem);
router.get("/", getSectorItems);
router.get("/:id", checkAuth, getOneSectorItem);
router.delete("/:id", checkAuth, deleteSectorItem);
router.patch("/:id", checkAuth, updateSectorItem);

module.exports = router;