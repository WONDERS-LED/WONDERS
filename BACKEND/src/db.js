const mongoose = require('mongoose')

const connectionDB = async()=>{
    try {
        await mongoose.connect(process.env.MONGO_URL)
        console.log("DataBase Connected Successfully")
    } catch (error) {
        console.log("Error occur at :- ",error)
        process.exit(1)
    }
}

module.exports = connectionDB

