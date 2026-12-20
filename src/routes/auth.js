const express = require("express");
const bcrypt = require("bcrypt");
const validator = require("validator");

const { validateSignUpData } = require("../utils/validation");
const User = require("../models/user");
const userAuth = require("../middlewares/auth.js");

const authRouter = express.Router();

authRouter.post("/signup", async (req, res) => {
  try {
    // validation of data
    validateSignUpData(req);

    const { firstName, lastName, emailId, password } = req.body;

    // Encrypt the password
    const passwordHash = await bcrypt.hash(password, 10);

    //Creating a new instance of the User model
    const userObj = new User({
      firstName,
      lastName,
      emailId,
      password: passwordHash,
    });
    const savedUser = await userObj.save();
    const token = await savedUser.getJst();

    res.cookie("token", token, {
      expires: new Date(Date.now() + 8 * 3600000),
    });
    res.json({ message: "User Added successfully!", data: savedUser });
  } catch (err) {
    res.status(400).send("Error: " + err.message);
  }
});

authRouter.post("/login", async (req, res) => {
  try {
    const { emailId, password } = req.body;

    if (!validator.isEmail(emailId)) {
      throw new Error("Email id not valid");
    }

    const user = await User.findOne({ emailId: emailId });
    if (!user) {
      throw new Error("Invalid credentials");
    }

    const isPasswordValid = await user.validatePassword(password);

    if (!isPasswordValid) {
      throw new Error("Invalid credentials");
    }

    // Create a JWT token
    const token = await user.getJWT();

    // Add the token to cookie and send the response back to the user
    res.cookie("token", token, { expires: new Date(Date.now() + 8 * 3600000) });

    res.send(user);
  } catch (err) {
    res.status(400).send("Error: " + err.message);
  }
});

authRouter.post("/logout", userAuth, async (req, res) => {
  res.clearCookie("token");
  res.send("Logged out");
});

module.exports = authRouter;
