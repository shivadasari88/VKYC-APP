const express = require("express");
const cors = require("cors");
const sequelize = require("./config/db");
const User = require("./models/User");
const authRoutes = require("./routes/auth");

require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

app.use("/auth", authRoutes);

sequelize.sync().then(() => console.log("DB Connected"));

app.listen(5000, () => console.log("Server running on port 5000"));
