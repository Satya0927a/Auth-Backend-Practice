const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const Usermodel = require('../models/user_model')
const authmiddleware = require('../middleware/authmiddleware')
const adminmiddlware = require('../middleware/adminmiddlware')
const userroute = require('express').Router()

userroute.get('/all',async(req , res )=>{
  const alluser = await Usermodel.find({})
  res.send(alluser)
})

userroute.post('/create',async(req , res,next)=>{
  const {username,password} = req.body
  if(!username || !password){
    return res.status(400).send({
      success:false,
      message:"Invalid inputs",
    })
  }
  if(username.length < 3 || password.length < 8){
    return res.status(400).send({
      success:false,
      message:"Invalid inputs the length of username and password must be greater than 3 and 8 respectively"
    })
  }
  try {
    const passwordhash = await bcrypt.hash(password,10)
    // console.log(username);
    
    const newuser =  new Usermodel({username:username,passwordHash:passwordhash})
    await newuser.save()
    res.status(201).send({
      success:true,
      message:"successfully created the new user"
    })
  } catch (error) {
    next(error)  
  }
})
userroute.post('/login',async(req,res,next)=>{
  const {username,password} = req.body
  if(!username || !password){
    return res.status(400).send({
      success:false,
      message:"Invalid inputs",
    })
  }
  if(username.length < 3 || password.length < 8){
    return res.status(400).send({
      success:false,
      message:"Invalid inputs the length of username and password must be greater than 3 and 8 respectively"
    })
  }
  try {
    const user = await Usermodel.findOne({username:username}).populate('notices','-postedby -__v')
    if(!user){
      return res.status(401).send({
        success:false,
        message:"Wrong credentials/not found"
      })
    }
    const verify = await bcrypt.compare(password,user.passwordHash)
    if(!verify){
      return res.status(401).send({
        success:false,
        message:"Wrong credentials"
      })
    }
    const payload = {
      username:username,
      userid : user._id
    }
    const token = jwt.sign(payload,process.env.SECRET,{expiresIn:"10m"})
    res.send({
      success:true,
      message:"successfully logged in",
      data:{
        username:username,
        userid:user._id,
        notices:user.notices,
        role:user.role,
        token:token
      }
    })
  } catch (error) {
    next(error)
  }
})
userroute.patch('/roleupdate',authmiddleware,adminmiddlware,async(req,res,next)=>{
  const {userid} = req.body
  if(!userid){
    return res.status(400).send({
      success:false,
      message:"Provide the userid of the user you want to update the role"
    })
  }
  const olduserdata = await Usermodel.findByIdAndUpdate(userid,{role:"admin"})
  if(!olduserdata){
    return res.status(404).send({
      success:false,
      message:"User not found"
    })
  }
  res.status(200).send({
    success:true,
    message:`Updated the role of the user named ${olduserdata.username}`
  })
})
module.exports = userroute