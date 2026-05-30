const User = require("../models/User");


// GET CURRENT USER
const getMyProfile = async (req, res) => {

  try {

    const user = await User.findById(req.user.id)
      .select("-password");

    if (!user) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    res.status(200).json(user);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });
  }
};


// UPDATE CURRENT USER
const updateMyProfile = async (req, res) => {

  try {

    const { name, email } = req.body;

    const user = await User.findById(req.user.id);

    if (!user) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    user.name = name || user.name;
    user.email = email || user.email;

    const updatedUser = await user.save();

    res.status(200).json({
      message: "Profile updated successfully",
      user: {
        id: updatedUser._id,
        name: updatedUser.name,
        email: updatedUser.email,
        role: updatedUser.role
      }
    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });
  }
};


// ADMIN - GET ALL USERS
const getAllUsers = async (req, res) => {

  try {

    const users = await User.find()
      .select("-password");

    res.status(200).json(users);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });
  }
};


// ADMIN - CHANGE USER ROLE
const changeUserRole = async (req, res) => {

  try {

    const { role } = req.body;

    const allowedRoles = [
      "ADMIN",
      "MANAGER",
      "USER"
    ];

    if (!allowedRoles.includes(role)) {

      return res.status(400).json({
        message: "Invalid role"
      });
    }

    const user = await User.findById(req.params.id);

    if (!user) {

      return res.status(404).json({
        message: "User not found"
      });
    }

    user.role = role;

    await user.save();

    res.status(200).json({
      message: "Role updated successfully",
      user
    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });
  }
};


module.exports = {
  getMyProfile,
  updateMyProfile,
  getAllUsers,
  changeUserRole
};