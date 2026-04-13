const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());
app.use(express.static("public"));

const PORT = process.env.PORT || 3000;
const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  console.error(
    "MONGODB_URI belum diset. Tambahkan env var MONGODB_URI terlebih dahulu.",
  );
  process.exit(1);
}

mongoose.connect(MONGODB_URI);

// Schema
const User = mongoose.model("User", {
  username: String,
  password: String,
});

// REGISTER
app.post("/register", async (req, res) => {
  const { username, password } = req.body;

  const user = new User({ username, password });
  await user.save();

  res.send("Register berhasil");
});

// LOGIN
app.post("/login", async (req, res) => {
  const { username, password } = req.body;

  const user = await User.findOne({ username, password });

  if (user) {
    res.send("Login berhasil");
  } else {
    res.send("Login gagal");
  }
});

app.listen(PORT, () => console.log(`Server jalan di http://localhost:${PORT}`));
