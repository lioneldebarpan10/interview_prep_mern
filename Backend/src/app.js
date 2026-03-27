const express = require("express");
const app = express();
const cookieParser = require("cookie-parser")

// require all the routes here
const authRoutes = require("./routes/auth.routes")

app.use(express.json())
app.use(cookieParser())

// Routes from /api/auth
app.use("/api/auth" , authRoutes)

module.exports = app