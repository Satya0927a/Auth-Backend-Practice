const adminmiddlware = require('../middleware/adminmiddlware')
const Notice_model = require('../models/notice_models')
const Usermodel = require('../models/user_model')

const noticeroute = require('express').Router()

noticeroute.get('/all', async (req, res, next) => {
  const allnotice = await Notice_model.find({}).select("notice description postedby createdAt updatedAt -_id").populate("postedby", "username -_id")
  res.send(allnotice)
})
noticeroute.post('/create', adminmiddlware, async (req, res, next) => {
  const { notice, description } = req.body
  const creatorid = req.user.userid
  const creator = await Usermodel.findById(creatorid)
  if (!creator) {
    return res.status(404).send({
      success: false,
      message: "User not found"
    })
  }
  if (!notice) {
    return res.status(400).send({
      success: false,
      message: "Invalid inputs"
    })
  }
  try {
    const newnotice = new Notice_model({ notice: notice, description: description, postedby: creatorid })
    await newnotice.save()
    creator.notices.push(newnotice._id)
    await creator.save()
    res.status(201).send({
      success: true,
      message: "posted the notice",
      notice: {
        _id: newnotice._id,
        notice: newnotice.notice,
        description: newnotice.description,
        createdAt: newnotice.createdAt,
        updatedAt: newnotice.updatedAt
      }
    })
  } catch (error) {
    next(error)
  }
})
noticeroute.delete('/delete', adminmiddlware, async (req, res, next) => {
  try {
    const { noticeid } = req.body
    if (!noticeid) {
      return res.status(400).send({
        success: false,
        message: "Invalid input provide notice id"
      })
    }
    const notice = await Notice_model.findById(noticeid)
    if (!notice) {
      return res.status(404).send({
        success: false,
        message: "Notice not found"
      })
    }
    if (notice.postedby != req.user.userid) {
      return res.status(401).send({
        success: false,
        message: "This notice doesnt belong to you"
      })
    }
    await Notice_model.findByIdAndDelete(noticeid)
    res.status(200).send({
      success: true,
      message: "The notice is deleted"
    })
    
  } catch (error) {
    next(error)
  }
})
module.exports = noticeroute