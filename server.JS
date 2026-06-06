require('dotenv').config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());
app.listen(process.env.PORT);
app.listen(process.env.MONGO_URI);
app.listen(process.env.SECRET_KEY);

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));

// Create schema
const UserSchema = new mongoose.Schema({
  username: String,
  password: String
});

const User = mongoose.model("User", UserSchema);

// Route to save user
app.post("/signup", async (req, res) => {
  try {
    const newUser = new User({
      username: req.body.username,
      password: req.body.password
    });

    await newUser.save();
    res.json({ message: "User saved!" });
  } catch (err) {
    res.status(500).json({ error: "Something went wrong" });
  }
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});