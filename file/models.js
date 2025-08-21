const { text } = require("express")
const mongoose = require("mongoose")

const userSchema= new mongoose.Schema({
    username: String,
    email: String,
    password: String,
    role: {type: String, enum: ["User", "Moderator"],
    default: "User"}
})

const commonSchema = new mongoose.Schema({
  user:{type: mongoose.Schema.Types.ObjectId, ref: "User"},
  text:String,
  createAt: {type: Date, default:Date.now}  
})

const postSchema = new mongoose.Schema({
    title: String,
    content: String,
    author:{type:mongoose.Schema.Types.ObjectId, ref:"User"},
    comments: [commentSchema],
    upvotes:[{type:mongoose.Schema.Types.ObjectId, ref:"User"}]
})

const User = mongoose.model("User", userSchema)
const Post = mongoose.model("Post",postSchema)
module.exports= {User,Post}