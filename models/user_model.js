const mongoose = require('mongoose')

const UserSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    unique: true,
    index:true
  },
  passwordHash: String,
  notices: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: "Notice"
  }],
  role:{
    type:String,
    enum:['user','admin'],
    default:'user'
  }
})

const Usermodel = new mongoose.model('User', UserSchema)

module.exports = Usermodel