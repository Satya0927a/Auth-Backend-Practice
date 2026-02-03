const mongoose = require('mongoose')

const noticeschema = new mongoose.Schema({
  notice: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  postedby: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  }
},
  {
    timestamps: true
  })

const Notice_model = new mongoose.model("Notice", noticeschema)

module.exports = Notice_model