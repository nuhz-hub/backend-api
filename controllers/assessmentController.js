const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

exports.submitAssessment = async (req, res) => {
  try {
    console.log("Assessment request received");
    console.log("Authenticated user:", req.user);
    console.log("Request body:", req.body);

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

    const assessment = await prisma.assessment.create({
      data: {
        question,
        answer,
        score,
        feedback,
        userID: req.user.userId,
      },
    });

    res.json(assessment);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      error: error.message,
    });
  }
};
