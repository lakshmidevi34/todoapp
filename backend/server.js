//create server
import express from 'express'
import mongoose from 'mongoose'
import cookieParser from 'cookie-parser'
import { userRoute } from './APIs/UserAPI.js'
import cors from 'cors';
import { UserModel } from './models/UserModel.js';
import { verifyToken } from './middleware/verifyToken.js';
const app=express()

//enable cors
app.use(cors({
    origin:['http://localhost:5173'],credentials:true
}));
//add body parser middleware
app.use(express.json())
//add cookie parser middleware
app.use(cookieParser());

//if path start with /user-api forward request to userRoute
app.use("/user-api",userRoute);
//connect to db
async function connectDBAndServer(){
    try{
        await mongoose.connect("mongodb://127.0.0.1:27017/tododb");
    console.log("server connected");
    app.listen(8000,console.log("server listening on port 8000"))
    }
    catch(err){
        console.log("Error in connection",err);
    }
}
 
connectDBAndServer();
//page refresh route
app.get("/refresh",verifyToken,async(req,res)=>{
    console.log("user is",req.user);
    let userObj=await UserModel.findOne({email:req.user.email})
    res.status(200).json({message:"user",payload:userObj})
})