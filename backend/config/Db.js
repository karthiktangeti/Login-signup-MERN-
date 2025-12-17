const mongoose = require("mongoose");
const connectDb = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL);
    console.log("Mongodb is connected");
  } catch (error) {
    console.log("Mongodb errror " + error);
  }
};
module.exports = connectDb;
 