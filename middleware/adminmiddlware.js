const Usermodel = require("../models/user_model")

const adminmiddlware = async(req,res,next)=>{
  try {
    const userid = req.user.userid 
    const user = await Usermodel.findById(userid)
    if(!user){
      return res.status(404).send({
        success:false,
        message:"the user is not found"
      })
    }
    if(user.role != 'admin'){
      return res.status(403).send({
        success:false,
        message:"Only admin can access this route"
      })
    }
    next()
  } catch (error) {
    next(error)
  }
}
module.exports = adminmiddlware