const express = require("express");

const router = express.Router();

const authMiddleware =
require("../middleware/authMiddleware");

const roleMiddleware =
require("../middleware/roleMiddleware");

const {
  getProjects,
  createProject,
  updateProject,
  deleteProject
} = require("../controllers/projectController");


// GET ALL PROJECTS
router.get(
  "/",
  authMiddleware,
  getProjects
);


// CREATE PROJECT
router.post(
  "/",
  authMiddleware,
  roleMiddleware(
    "MANAGER",
    "ADMIN"
  ),
  createProject
);


// UPDATE PROJECT
router.put(
  "/:id",
  authMiddleware,
  roleMiddleware(
    "MANAGER",
    "ADMIN"
  ),
  updateProject
);


// DELETE PROJECT
router.delete(
  "/:id",
  authMiddleware,
  roleMiddleware("ADMIN"),
  deleteProject
);

module.exports = router;