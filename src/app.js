const express = require("express");
const { connectDB } = require("./config/database");
const User = require("./models/user");

const app = express();

app.post("/signup", async (req, res) => {
  const userObj = new User({
    firstName: "Prateek",
    lastName: "Srivastava",
    emailId: "abc@def.com",
    password: "abcdefgh",
  });

  try {
    await userObj.save();
    res.send("Data added successfully");
  } catch (err) {
    res.status(400).send("Error saving the user: " + err.message);
  }
});

connectDB()
  .then(() => {
    console.log("Database connection estabished");
    app.listen(3000, () => {
      console.log("Server is sccessfully listening on port 3000.");
    });
  })
  .catch((err) => {
    console.log("Database cannot be connected");
  });
