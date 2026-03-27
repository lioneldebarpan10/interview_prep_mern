const express = require("express")
const authRouter = express.Router()
const { registerUserController , loginUserController, logoutUserController, getMeController } = require("../controllers/auth.controller")
const { authUser } = require("../middleware/auth.middleware")

/**
 * - POST /api/auth/register
 * - Register a new user (Public Route)
 */
authRouter.post("/register", registerUserController)

/**
 * - POST /api/auth/login
 * - login a  user (Public Route)
 */
authRouter.post("/login", loginUserController)

/**
 * - GET /api/auth/logout
 * - logout a  user (Public Route)
 */
authRouter.get("/logout" , logoutUserController)

/**
 * - GET /api/auth/get-me
 * - get the details of currently logged-in user
 * - Private protected route
 */
authRouter.get("/get-me" , authUser, getMeController)

module.exports = authRouter