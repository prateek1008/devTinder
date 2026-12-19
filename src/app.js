const express = require("express");
const connectDB = require("./config/database");
const cookieParser = require("cookie-parser");
const userAuth = require("./middlewares/auth.js");

const app = express();

app.use(express.json());
app.use(cookieParser());

const authRouter = require("./routes/auth");
const profileRouter = require("./routes/profile");
const requestRouter = require("./routes/request");
const userRouter = require("./routes/user.js");

app.use("/", authRouter);

app.use(userAuth);

app.use("/", profileRouter);
app.use("/", requestRouter);
app.use("/", userRouter);

connectDB()
  .then(() => {
    console.log("Database connection estabished");
    app.listen(3000, () => {
      console.log("Server is successfully listening on port 3000.");
    });
  })
  .catch((err) => {
    console.log("Database cannot be connected");
  });
