const { Router } = require("express");

const checkAuth = require("../middlewares/checkAuth.js");
const {
  createWork,
  deleteWork,
  getOneWork,
  getUncheckedWorksBySectors,
  getWorks,
  updateWork,
} = require("../controllers/work.js");
const checkPermission = require("../middlewares/checkPermission.js");
const deadline = require("../middlewares/deadline.js");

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

module.exports = router;