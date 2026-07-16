require("dotenv").config();

const express = require("express");
const cors = require("cors");

const userRoutes = require("./routes/userRoutes");
const authRoutes = require("./routes/authRoutes");

const app = express();

app.use(cors());

app.use(express.json());

app.use("/", userRoutes);
app.use("/auth", authRoutes);

app.get("/", (req, res) => {
  res.send("Backend API Running");
});

const PORT = 3000;

app.post("/assessment", async (req, res) => {
  try {
    const { question, answer } = req.body;

    let score = 50;

    if (answer.length > 100) score = 70;
    if (answer.length > 300) score = 80;
    if (answer.length > 600) score = 90;

    let feedback = "";

    if (score < 70) {
      feedback =
        "Your answer is too brief. Discuss databases, caching, scalability, and load balancing.";
    } else if (score < 85) {
      feedback =
        "Good effort. Consider adding fault tolerance, monitoring, and database sharding.";
    } else {
      feedback =
        "Strong answer. You covered many important system design concepts.";
    }

    res.json({
      question,
      score,
      feedback,
    });
  } catch (error) {
    res.status(500).json({
      error: error.message,
    });
  }
});
app.listen(3000, () => {
  console.log(`Server running on port ${PORT}`);
});
