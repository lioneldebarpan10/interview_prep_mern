const userModel = require("../models/user.model")
const tokenBlacklistModel = require("../models/blacklist.model")
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken");

async function registerUserController(req, res) {

   const { username, email, password } = req.body

   // step -1 validate request
   if (!username || !email || !password) {
      return res.status(400).json({
         message: "User name, email & password are required"
      })
   }
   // step -2 check if user exists
   const isUserAlreadyExists = await userModel.findOne({
      $or: [
         { username },
         { email }
      ]
   })

   if (isUserAlreadyExists) {
      return res.status(400).json({
         message: "Account already exists with same username or email"
      })
   }

   // step-3 hashed password
   const hashedPassword = await bcrypt.hash(password, 10)

   // step - 4 create a new user
   const user = await userModel.create({
      username,
      email,
      password: hashedPassword
   })

   // step - 5 create a token
   const token = jwt.sign(
      { id: user._id, username: user.username },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
   )

   // step - 6 set cookie
   res.cookie("token", token)

   // step 7  response creation
   res.status(201).json({
      message: "User registered sucessfully",
      user: {
         id: user._id,
         username: user.username,
         email: user.email
      }
   })

}

async function loginUserController(req, res) {
   const { email, password } = req.body

   // step - 1 validate request
   if (!email || !password) {
      return res.status(400).json({
         message: "Email & passowrd both are required"
      })
   }

   // step - 2 check user exists or not
   const user = await userModel.findOne({ email })
   if (!user) {
      return res.status(400).json({
         message: "Invalid email or password"
      })
   }

   // step-3 check if the password is valid or not
   const isPasswordValid = await bcrypt.compare(password, user.password)

   if (!isPasswordValid) {
      return res.status(400).json({
         message: "Invalid email or password"
      })
   }

   // step - 4 create a token for this request also
   const token = jwt.sign(
      { id: user._id, username: user.username },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
   )
   // step - 5 set cookie
   res.cookie("token", token)

   res.status(200).json({
      message: "User Logged in Sucessfully",
      user: {
         id: user._id,
         username: user.username,
         email: user.email
      }
   })
}

async function logoutUserController(req, res) {
   const token = req.cookies.token

   if (token) {
      await tokenBlacklistModel.create({ token })
   }
   res.clearCookie("token")

   res.status(200).json({
      message: "user logged out sucessfully"
   })
}

async function getMeController(req, res) {

   const user = await userModel.findById(req.user.id)

   res.status(200).json({
      message: "User details fetched successfully",
      user: {
         id: user._id,
         username: user.username,
         email: user.email
      }
   })
}


module.exports = {
   registerUserController,
   loginUserController,
   logoutUserController,
   getMeController
}