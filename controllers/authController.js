const { PrismaClient } = require("@prisma/client");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const prisma = new PrismaClient();

const JWT_SECRET = process.env.JWT_SECRET;

// Register
exports.register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
      },
    });

    const { password: _, ...userWithoutpassword } = user;

    res.status(201).json({
      message: "User registered successfully",
      user: userWithoutpassword,
    });
  } catch (error) {
    res.status(500).json({
      error: error.message,
    });
  }
};

// login
exports.login = async (req, res) => {
  try {
    console.log("LOGIN START");

    console.log("About to query Prisma...");
    const { email, password } = req.body;

    const user = await prisma.user.findUnique({
      where: { email },
    });
    console.log("Query completed.");

    console.log("User found:", user);

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    const isValid = await bcrypt.compare(password, user.password);

    if (!isValid) {
      return res.status(401).json({
        message: "Invalid password",
      });
    }

    const token = jwt.sign(
      {
        userId: user.id,
        email: user.email,
      },
      JWT_SECRET,
      {
        expiresIn: "1h",
      },
    );

    res.json({
      message: "Login successful",
      token,
    });
  } catch (error) {
    console.error("LOGIN ERROR:", error);

    res.status(500).json({
      error: error.message,
    });
  }
};
