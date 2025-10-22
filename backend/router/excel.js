const { Router } = require("express");

const checkAuth = require("../middlewares/checkAuth.js");
const { exportFile } = require("../controllers/excel.js");
const checkPermission = require("../middlewares/checkPermission.js");

const router = new Router();

router.get(
  "/",
  checkAuth,
  checkPermission([
    "admin",
    "director",
    "manager",
    "faculty_manager",
    "chair_manager",
  ]),
  exportFile
);

module.exports = router;