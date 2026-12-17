const mongoose = require("mongoose");

const connectDB = async () => {
  await mongoose.connect(
    "mongodb+srv://srivastavaprateek1994_db_user:Ei0yCsKZSpDzh8yR@namastenode.uwjdyqw.mongodb.net/devTinder",
  );
};

module.exports = {
    connectDB
}
