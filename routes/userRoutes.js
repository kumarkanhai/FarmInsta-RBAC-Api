const express = require("express");

const router = express.Router();

const authMiddleware =
require("../middleware/authMiddleware");

const roleMiddleware =
require("../middleware/roleMiddleware");

const {
  getMyProfile,
  updateMyProfile,
  getAllUsers,
  changeUserRole
} = require("../controllers/userController");


// USER
router.get(
  "/me",
  authMiddleware,
  getMyProfile
);

router.put(
  "/me",
  authMiddleware,
  updateMyProfile
);


// ADMIN
router.get(
  "/",
  authMiddleware,
  roleMiddleware("ADMIN"),
  getAllUsers
);

router.patch(
  "/:id/role",
  authMiddleware,
  roleMiddleware("ADMIN"),
  changeUserRole
);

module.exports = router;