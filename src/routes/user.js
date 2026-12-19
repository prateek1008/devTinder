const express = require("express");

const User = require("../models/user");
const userAuth = require("../middlewares/auth.js");

const userRouter = express.Router();

// FEED API - GET all the users from db
userRouter.get("/feed", userAuth, async (req, res) => {
  try {
    const users = await User.find({});
    res.send(users);
  } catch (err) {
    res.status(400).send("Error getting all the records:" + err.message);
  }
});

module.exports = userRouter;
