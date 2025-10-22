const { Router } = require("express");

const checkAuth = require("../middlewares/checkAuth.js");
const {
  createChair,
  deleteChair,
  getChairs,
  getOneChair,
  updateChair,
} = require("../controllers/chair.js");

const router = new Router();

router.post("/", checkAuth, createChair);
router.get("/", getChairs);
router.get("/:id", checkAuth, getOneChair);
router.delete("/:id", checkAuth, deleteChair);
router.patch("/:id", checkAuth, updateChair);

module.exports = router;