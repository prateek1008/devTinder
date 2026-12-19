const express = require("express");
const bcrypt = require("bcrypt");

const User = require("../models/user");
const {
  validateEditProfileData,
  validateEditPasswordData,
} = require("../utils/validation");
const userAuth = require("../middlewares/auth.js");

const profileRouter = express.Router();

profileRouter.get("/profile/view", userAuth, async (req, res) => {
  try {
    res.send(req.user);
  } catch (err) {
    res.status(400).send("Error: " + err.message);
  }
});

// Get User by email
profileRouter.get("/user", userAuth, async (req, res) => {
  const userEmail = req.body.emailId;
  try {
    const users = await User.find({ emailId: userEmail });
    if (!users.length) {
      res.status(404).send("User not found");
    }
    res.send(users);
  } catch (err) {
    res.status(400).send("Error getting the record:" + err.message);
  }
});

// update data of the user
profileRouter.patch("/profile/edit", userAuth, async (req, res) => {
  try {
    if (!validateEditProfileData(req)) {
      throw new Error("Update not allowed");
    }

    const userId = req.user._id;
    const data = req.body;

    const user = await User.findByIdAndUpdate(userId, data, {
      runValidators: true,
      returnDocument: "after",
    });
    res.json({
      message: `${user.firstName}! Your Profile updated successfully.`,
      user,
    });
  } catch (err) {
    res.status(400).send("Error updating user:" + err.message);
  }
});

profileRouter.patch("/profile/password", async (req, res) => {
  try {
    if (!validateEditPasswordData(req)) {
      throw new Error("Password update not allowed");
    }

    const user = await User.findOne({ emailId: req.body.emailId });
    if (!user) {
      res.status(404).send("User not found");
    }

    const passwordHash = await bcrypt.hash(req.body.password, 10);

    const updatedUser = await User.findByIdAndUpdate(
      user._id,
      { password: passwordHash },
      {
        runValidators: true,
      },
    );
    res.send("Your password updated successfully.");
  } catch (err) {
    res.status(400).send("Error updating password:" + err.message);
  }
});

// Delete API by Id
profileRouter.delete("/user", userAuth, async (req, res) => {
  try {
    const userId = req.body.userId;
    await User.findByIdAndDelete(userId);
    res.send("User deleted successfully");
  } catch (err) {
    res.status(400).send("Error deleting user:" + err.message);
  }
});

module.exports = profileRouter;
