const { Router } = require("express");

const checkAuth = require("../middlewares/checkAuth.js");
const {
  createFaculty,
  deleteFaculty,
  getFaculties,
  getOneFaculty,
  updateFaculty,
} = require("../controllers/faculty.js");

const router = new Router();

router.post("/", checkAuth, createFaculty);
router.get("/", checkAuth, getFaculties);
router.get("/:id", checkAuth, getOneFaculty);
router.delete("/:id", checkAuth, deleteFaculty);
router.patch("/:id", checkAuth, updateFaculty);

module.exports = router;