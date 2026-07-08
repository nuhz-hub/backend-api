const express = require("express");
const cors = require("cors");

const userRoutes = require("./routes/userRoutes");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

app.use("/", userRoutes);

app.get("/", (req, res) => {
  res.send("Backend API Running");
});

app.post("/assessment", async (req, res) => {
  console.log("Assessment request received!");
  console.log(req.body);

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

    console.log("About to send response...");
    res.json({
      question,
      score,
      feedback,
    });

    console.log("Response sent.");
    
  } catch (error) {
    console.error("BACKEND ERROR:", error);

    res.status(500).json({
      error: error.message,
    });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});