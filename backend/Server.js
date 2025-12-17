const connectDb = require("./config/Db");
const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
dotenv.config();
connectDb();

const app = express();
app.use(cors());
app.use(express.json());
app.use("/api/auth", require("./routes/auth"));
app.get("/", (req, res) => {
  res.send("server is running");
});
const PORT = process.env.PORT;
app.listen(PORT, () => {
  console.log("server running on port " + PORT);
});
