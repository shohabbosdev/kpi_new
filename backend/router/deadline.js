const { Router } = require("express");

const checkAuth = require("../middlewares/checkAuth.js");
const {
  createDeadline,
  getDeadlines,
  updateDeadline,
} = require("../controllers/deadline.js");
const checkPermission = require("../middlewares/checkPermission.js");

const router = new Router();

router.post(
  "/",
  checkAuth,
  checkPermission(["admin", "director"]),
  createDeadline
);
router.get("/", checkAuth, getDeadlines);
router.patch(
  "/",
  checkAuth,
  checkPermission(["admin", "director"]),
  updateDeadline
);

module.exports = router;