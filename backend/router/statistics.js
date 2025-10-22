const { Router } = require("express");
const {
  getStatistics,
  resetStats,
  setAssess,
  setStatistics,
  updateStatsByWorks,
} = require("../controllers/statistics.js");
const checkAuth = require("../middlewares/checkAuth.js");
const checkPermission = require("../middlewares/checkPermission.js");
const deadline = require("../middlewares/deadline.js");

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

module.exports = router;