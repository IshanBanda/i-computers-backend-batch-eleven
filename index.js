import express from "express";
import mongoose, { overwriteMiddlewareResult } from "mongoose";
import studentRouter from "./routers/studentRouter.js";

let app = express()

app.use(express.json())

app.use('/students', studentRouter)

const mongoDBURL ="mongodb+srv://admin:admin@cluster0.lhappa5.mongodb.net/dev?appName=Cluster0"

mongoose.connect(mongoDBURL).then(
    ()=>{ 
        console.log("connected to mongoDB succesfully")
     }
)

app.listen(
    3000,
    ()=>{
        console.log("server started succesfully")
        console.log("Listning on port 3000")
    }
)