require("dotenv").config();

const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

async function test() {
  try {
    console.log("DATABASE_URL:", process.env.DATABASE_URL);

    const users = await prisma.user.findMany();

    console.log("SUCCESS");
    console.log(users);
  } catch (error) {
    console.error("ERROR:");
    console.error(error);
  } finally {
    await prisma.$disconnect();
  }
}

test();
