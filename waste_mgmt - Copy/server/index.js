const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const wasteRoutes = require("./routes/wasteRoutes");
const app = express();
app.use(express.json());
app.use(cors());

mongoose
  .connect("mongodb://localhost:27017/waste")
  .then(() => {
    console.log("mongodb connected");
  })
  .catch(() => {
    console.log("error connecting to mongodb");
  });

app.use("/api/waste", wasteRoutes);
app.listen(5000, () => {
  console.log("server running on port 5000");
});
