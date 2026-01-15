import express from 'express';
import {hash,compare} from 'bcryptjs'
import { UserModel } from '../models/UserModel.js';
import jwt from 'jsonwebtoken'
import { verifyToken } from '../middleware/verifyToken.js';
const {sign}=jwt
export const userRoute=express.Router()
//define API routes
//route for user registration
userRoute.post('/user',async(req,res)=>{
    try{
        //get user object
        let newUser=req.body;
        //hash password
        let hashedPassword=await hash(newUser.password,12)
        //replace plain password with hashed password
        newUser.password=hashedPassword;
        //create new user doc
        let newUserdoc=new UserModel(newUser);
        //save in db
        await newUserdoc.save();
        //send res
        res.status(201).json({message:"User created successfully"});
    }catch(err){
        res.status(400).json({message:err.message})
    }
})

//route for user authentication (login)
userRoute.post('/login',async(req,res)=>{
    try{
        //get user cred obj
        let credObj=req.body;
        //check email
        let userInDb=await UserModel.findOne({email:credObj.email});
        //if user not found
        if(userInDb===null){
            res.status(404).json({message:"Invali email"});
        }else{
            //compare password
            let isEqual=await compare(credObj.password,userInDb.password)
            //if password not matched
            if(isEqual===false){
                res.status(404).json({message:"Invalid password"});
            }else{
                let encodedToken=sign({email:userInDb.email},"abcdef",{expiresIn:'1h'});
                //save in cookies
                res.cookie('token',encodedToken,{
                    httpOnly:true,
                    secure:true,
                    sameSite:'strict'
                })
                //response
                res.json({
                    message: "login Success",
                    token: encodedToken,
                    payload: userInDb
                });
            }
        }
    }catch(err){
        res.status(400).json({message:err.message});
    }
})


//route for user log out
userRoute.get("/logout",(req,res)=>{
  res.clearCookie("token",{
    httpOnly:true,
    sameSite:"none",
    secure:true
  });
  //res
  res.status(200).json({message:"Logout is successful"});
})

//route to add new todo
userRoute.put('/todo/:userid',async(req,res)=>{
    //get new task object
    let newTask=req.body;
    //get user id from URL
    let uid=req.params.userid;
    //push newtask to "todos" array of user obj
    let userAfterAddingTodo=await UserModel.findOneAndUpdate(
        {_id:uid},
        {$push:{todos:newTask}},
        {new:true}
    )
    //send res
    res.status(200).json({message:"todo added",payload:userAfterAddingTodo})
})

//route to edit todo
userRoute.put('/edit-todo/userid/:userid/taskid/:taskid', async (req, res) => {
  try {
    let { userid, taskid } = req.params;
    let modifiedTaskObj = req.body;

    let updatedUser = await UserModel.findOneAndUpdate(
      { _id: userid, "todos._id": taskid },
      {
        $set: {
          "todos.$.taskName": modifiedTaskObj.taskName,
          "todos.$.description": modifiedTaskObj.description,
          "todos.$.status": modifiedTaskObj.status
        }
      },
      { new: true }
    );

    if (!updatedUser) {
      return res.status(404).json({ message: "User or task not found" });
    }

    res.json({ message: "Task updated successfully", payload: updatedUser });

  } catch (err) {
    res.status(500).json({ message: "Task not updated", error: err });
  }
});

//route to edit status
userRoute.put('/edit-status/userid/:userid/taskid/:taskid', async (req, res) => {
  try {
    let { userid, taskid } = req.params;
    // let modifiedTaskObj = req.body;

    let updatedUser = await UserModel.findOneAndUpdate(
      { _id: userid, "todos._id": taskid },
      {
        $set: {
          "todos.$.status": "completed"
        }
      },
      { new: true }
    );

    if (!updatedUser) {
      return res.status(404).json({ message: "User or task not found" });
    }

    res.json({ message: "Task updated successfully", payload: updatedUser });

  } catch (err) {
    res.status(500).json({ message: "Task not updated", error: err });
  }
});// in this route we don't need to use the request body for the data to be modified in the database cause we are just modifing the status so it is good to directly modify the status while finding and updating it

//route delete a task
userRoute.put('/delete-todo/userid/:userid/taskid/:taskid', async (req, res) => {
  try {
    let { userid, taskid } = req.params;
    // let modifiedTaskObj = req.body;

    let userWithModifiedTask = await UserModel.findOneAndUpdate(
      { _id: userid, },
      {$pull:{todos: {_id: taskid}}},
      { new: true }
    );

    res.json({ message: "Task deleted", payload: userWithModifiedTask });

  } catch (err) {
    res.status(500).json({ message: "Task not updated", error: err });
  }
});
