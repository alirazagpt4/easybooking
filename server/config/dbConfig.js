const mongoose = require("mongoose");

mongoose.connect('mongodb://localhost:27017/ezbooking');

const db = mongoose.connection;

db.on("connected", () => {
  console.log("Mongo Db Connection Successful");
});

db.on("error", () => {
  console.log("Mongo Db Connection Failed");
});
