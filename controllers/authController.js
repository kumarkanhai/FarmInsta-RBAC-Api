const jwt = require("jsonwebtoken");

const User = require("../models/User");
const RefreshToken = require("../models/RefreshToken");

const bcrypt = require("bcryptjs");

const {
  generateAccessToken,
  generateRefreshToken
} = require("../utils/generateToken");


// REGISTER
const register = async (req, res) => {

  try {

    const { name, email, password } = req.body;

    const userExists =
      await User.findOne({ email });

    if (userExists) {
      return res.status(400).json({
        message: "User already exists"
      });
    }

    const hashedPassword =
      await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      password: hashedPassword
    });

    res.status(201).json({
      message: "User Registered Successfully"
    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });
  }
};


// LOGIN
const login = async (req, res) => {

  try {

    const { email, password } = req.body;

    const user =
      await User.findOne({ email });

    if (!user) {
      return res.status(400).json({
        message: "User not found"
      });
    }

    const isMatch =
      await bcrypt.compare(
        password,
        user.password
      );

    if (!isMatch) {
      return res.status(400).json({
        message: "Invalid Credentials"
      });
    }

    const accessToken =
      generateAccessToken(user);

    const refreshToken =
      generateRefreshToken(user);

    await RefreshToken.create({
      token: refreshToken,
  user: user._id,
  expiresAt: new Date(
    Date.now() + 7 * 24 * 60 * 60 * 1000
  )
    });

    res.cookie(
      "refreshToken",
      refreshToken,
      {
        httpOnly: true,
        secure: false,
        sameSite: "strict"
      }
    );

    res.status(200).json({
      message: "Login Successful",
      accessToken
    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });
  }
};


// REFRESH TOKEN
const refreshAccessToken = async (req, res) => {

  try {

    const refreshToken =
      req.cookies.refreshToken;

    if (!refreshToken) {

      return res.status(401).json({
        message: "Refresh Token Missing"
      });
    }

    const storedToken =
      await RefreshToken.findOne({
        token: refreshToken
      });

    if (!storedToken) {

      return res.status(401).json({
        message: "Invalid Refresh Token"
      });
    }

    const decoded = jwt.verify(
      refreshToken,
      process.env.JWT_REFRESH_SECRET
    );

    const user =
      await User.findById(decoded.id);

    if (!user) {

      return res.status(404).json({
        message: "User Not Found"
      });
    }

    const newAccessToken =
      generateAccessToken(user);

    res.status(200).json({
      accessToken: newAccessToken
    });

  } catch (error) {

    res.status(401).json({
      message: "Refresh Token Expired"
    });
  }
};


// LOGOUT
const logout = async (req, res) => {

  try {

    const refreshToken =
      req.cookies.refreshToken;

    if (refreshToken) {

      await RefreshToken.deleteOne({
        token: refreshToken
      });
    }

    res.clearCookie("refreshToken");

    res.status(200).json({
      message: "Logged Out Successfully"
    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });
  }
};

module.exports = {
  register,
  login,
  refreshAccessToken,
  logout
};