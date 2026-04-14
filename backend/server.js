//create server
// import express from 'express'
// import mongoose from 'mongoose'
// import cookieParser from 'cookie-parser'
// import { userRoute } from './APIs/UserAPI.js'
// import cors from 'cors';
// import { UserModel } from './models/UserModel.js';
// import { verifyToken } from './middleware/verifyToken.js';
// const app=express()

// //enable cors
// app.use(cors({
//     origin:['http://localhost:5173'],credentials:true
// }));
// //add body parser middleware
// app.use(express.json())
// //add cookie parser middleware
// app.use(cookieParser());

// //if path start with /user-api forward request to userRoute
// app.use("/user-api",userRoute);
// //connect to db
// async function connectDBAndServer(){
//     try{
//         await mongoose.connect("mongodb://127.0.0.1:27017/tododb");
//     console.log("server connected");
//     app.listen(8000,console.log("server listening on port 8000"))
//     }
//     catch(err){
//         console.log("Error in connection",err);
//     }
// }
 
// connectDBAndServer();
// //page refresh route
// app.get("/refresh",verifyToken,async(req,res)=>{
//     console.log("user is",req.user);
//     let userObj=await UserModel.findOne({email:req.user.email})
//     res.status(200).json({message:"user",payload:userObj})
// })


import express from 'express'
import mongoose from 'mongoose'
import cookieParser from 'cookie-parser'
import dotenv from 'dotenv'
import cors from 'cors'

import { userRoute } from './APIs/UserAPI.js'
import { UserModel } from './models/UserModel.js'
import { verifyToken } from './middleware/verifyToken.js'

// load env variables
dotenv.config()

const app = express()

// trust proxy (IMPORTANT for deployment platforms like Render)
app.set('trust proxy', 1)

// enable CORS
app.use(cors({
    origin: process.env.CLIENT_URL,  // frontend URL from .env
    credentials: true
}))

// middlewares
app.use(express.json())
app.use(cookieParser())

// routes
app.use("/user-api", userRoute)

// refresh route
app.get("/refresh", verifyToken, async (req, res) => {
    try {
        console.log("user is", req.user);

        let userObj = await UserModel.findOne({ email: req.user.email })

        res.status(200).json({
            message: "user",
            payload: userObj
        })
    } catch (err) {
        res.status(500).json({ message: "Error fetching user", error: err.message })
    }
})

// connect DB + start server
async function connectDBAndServer() {
    try {
        await mongoose.connect(process.env.MONGO_URI)

        console.log("MongoDB connected")

        const PORT = process.env.PORT || 8000

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`)
        })

    } catch (err) {
        console.log("Error in connection", err)
    }
}

connectDBAndServer()
