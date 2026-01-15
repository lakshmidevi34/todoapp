import { Schema,model } from "mongoose";
//creare user schema
const userSchema=new Schema({
    name:{
        type:String,
        required:true,
    },
    email:{
        type:String,
        required:true,
        unique:[true,"User already existed with this Email"]
    },
    password:{
        type:String,
        required:true,
    },
    todos:[{
        taskName:{
            type:String,
            required:true,
        },
        description:{
            type:String,
            required:true,
        },
        status:{
            type:String,
            default:"pending"
        }
    }]
},{
    versionKey:false,
    timestamps:true,
    strict:true
}
);
//creatre a user model
export const UserModel=model("user",userSchema);