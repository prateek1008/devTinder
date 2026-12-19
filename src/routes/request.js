const express = require("express");

const requestRouter = express.Router();

requestRouter.post("/sendConnectionRequest", async (req, res) => {
  try {
    res.send("Connection Request Sent");
  } catch (err) {
    res.status(400).send("Error: " + err.message);
  }
});

module.exports = requestRouter;