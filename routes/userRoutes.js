const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const userController = require("../controllers/userController");

router.post("/users", userController.createUser);

router.get("/users", userController.getUsers);

router.get("/users/:id", userController.getUser);

router.put("/users/:id", userController.updateUser);

router.delete("/users/:id", userController.deleteUser);

router.get("/profile", authMiddleware, userController.getProfile);

module.exports = router;
