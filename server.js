require("dotenv").config();

const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const cookieParser = require("cookie-parser");

const connectDB = require("./config/db");

const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");
const projectRoutes = require("./routes/projectRoutes");

const app = express();

connectDB();

app.use(express.json());
app.use(cors());
app.use(helmet());
app.use(cookieParser());

app.get("/test-db", async (req, res) => {
  try {
    const User = require("./models/User");

    const users = await User.find();

    res.json(users);
  } catch (error) {
    res.status(500).json({
      error: error.message
    });
  }
});

app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/projects", projectRoutes);

app.listen(process.env.PORT, () => {
  console.log(`Server Running On ${process.env.PORT}`);
});