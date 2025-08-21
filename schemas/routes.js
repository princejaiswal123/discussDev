const express= require("express")
const jwt= require("jsonwebtoken")
const bcrypt= require("bcryptjs")
const {User,Post} = require("./models")
const { use } = require("react")
const router = express.Router()
router.use((req,res,next)=>{
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`)
    next()
})
 
const auth= (req,res,next)=>{
    const token = req.headers.authorization?.split(" ")[1];
    if (! token) return
    res.status(401).send("Unauthorized")
    try{
        req.user= jwt.verify(token,process.env.JWT_SECRET)
        next()
    }catch{
        res.status(401).send("Invalid token")
    }
}

const isMod = (req,res,next)=>{
    if(req.user.role !=="Moderator")
        return res.status(403).send("Forbidden")
    next()
}

router.post("/register",async (req,res)=>{
    const {username, email,password,role}= req.body
    const hashed= await bcrypt.hash(password,10)
    await User.create({username,email,password:hashed,role})
    res.send("User registered")
})

router.post("/login", async(req,res)=>{
    const {email,password}= req.body
    const user = await User.findOne({email})
    if(!user ||  !(await bcrypt.compare(password,user.password))){
        return res.status(401).send("Invalid")
    }

    const token = jwt.sign({id:use_id,
        role:user.role
    },process.env.JWT_SECRET)
    res.json({token});
})

