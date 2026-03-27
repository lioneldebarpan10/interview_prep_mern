const mongoose = require("mongoose")

async function connectToDB() {

   try {
      await mongoose.connect(process.env.MONGO_URI)
      console.log("Database connected sucessfully")
   }
   catch(error){
      console.log(error)
   }
}

module.exports = connectToDB;