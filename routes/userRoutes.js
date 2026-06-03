const express = require('express');
const userController = require('../controllers/userController');

const userRoutes = express.Router();

userRoutes.post("/create", userController.create);
userRoutes.get("/getuser", userController.view);
userRoutes.get("/:id", userController.viewAll);
userRoutes.put("/update/:id", userController.updateUser);
userRoutes.delete("/delete/:id", userController.deleteUser);

module.exports =  userRoutes;