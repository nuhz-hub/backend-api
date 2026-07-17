require("dotenv").config();
console.log("DATABASE_URL:", process.env.DATABASE_URL);
console.log("JWT_SECRET loaded:", !!process.env.JWT_SECRET);

const express = require("express");
const cors = require("cors");

const userRoutes = require("./routes/userRoutes");
const authRoutes = require("./routes/authRoutes");
const assessmentRoutes = require("./routes/assessmentRoutes");

const app = express();

app.use(cors());

app.use(express.json());

app.use("/", userRoutes);
app.use("/auth", authRoutes);
app.use("/assessment", assessmentRoutes);
app.get("/", (req, res) => {
  res.send("Backend API Running");
});

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
