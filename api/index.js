const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(express.json());
app.use(cors());

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  throw new Error("MONGODB_URI belum diset");
}

// Reuse cached connection on warm serverless invocations.
let cachedConnection = global.__mongooseConnection;
if (!cachedConnection) {
  cachedConnection = mongoose.connect(MONGODB_URI);
  global.__mongooseConnection = cachedConnection;
}

const User =
  mongoose.models.User ||
  mongoose.model("User", {
    username: String,
    password: String,
  });

app.post("/register", async (req, res) => {
  await cachedConnection;

  const { username, password } = req.body;
  const user = new User({ username, password });
  await user.save();

  res.send("Register berhasil");
});

app.post("/login", async (req, res) => {
  await cachedConnection;

  const { username, password } = req.body;
  const user = await User.findOne({ username, password });

  if (user) {
    res.send("Login berhasil");
  } else {
    res.send("Login gagal");
  }
});

module.exports = app;