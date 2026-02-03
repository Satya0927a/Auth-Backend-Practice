const express = require('express')
const mongoose = require('mongoose')
const userroute = require('./controller/user_cnt')
const errormiddleware = require('./middleware/errormiddleware')
const noticeroute = require('./controller/notice_cnt')
const authmiddleware = require('./middleware/authmiddleware')
const app = express()
app.use(express.json())

//?connecting to the database
if(mongoose.connect(process.env.MONGO_URI)){
  console.log("Connected to the database");
}
else{
  console.log("Couldnt connect to the database");
}

app.get('/',async(req,res)=>{
  res.send("welcome")
})
app.use('/user',userroute)
app.use('/notice',authmiddleware,noticeroute)

app.use(errormiddleware)

module.exports = app