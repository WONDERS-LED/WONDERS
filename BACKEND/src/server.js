const express = require('express')
const app = express()
const cors = require('cors')
const cookieParser = require('cookie-parser')
const connectionDB = require('./db.js')
const axios = require("axios")
const compression = require("compression")
const helmet = require("helmet")
const morgan = require("morgan")
require('dotenv').config({quiet:true})

app.use(cors({
    origin : process.env.CLIENT_URL,
    credentials:true
}))

if(process.env.NODE_ENV === "development"){
   app.use(morgan("dev"));
}

app.use(express.json())
app.use(compression())
app.use(helmet())
app.use(express.urlencoded({extended:true}))
app.use(cookieParser())
connectionDB()

const url = process.env.BACKEND_URL
const interval = process.env.INTERVAL

function reloadWebsite(){
    axios
    .get(url)
    .then((response)=>{
        console.log("Website Reloaded")
    })
    .catch((error)=>{
        console.error(`Error at ${error.message}`)
    })
}

setInterval(reloadWebsite,interval)

app.get('/',(req,res)=>{
    res.status(200).send("API is Running")
})

const userRoutes = require('./routes/userRoutes.js')
const categoryRoutes = require("./routes/category.routes.js")
const productRoutes = require("./routes/product.routes.js")
app.use('/user',userRoutes)
app.use('/category',categoryRoutes)
app.use('/product',productRoutes)
const PORT = process.env.PORT || 3000
app.listen(process.env.PORT,()=>{
    console.log("Server is Live")
})
