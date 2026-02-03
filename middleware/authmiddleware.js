const jwt = require("jsonwebtoken")

const authmiddleware = (req, res, next) => {
  const header = req.headers.authorization
  if (!header) {
    return res.status(401).send({
      success: false,
      message: "unauthorized for this route"
    })
  }
  try {
    const token = header.replace("Bearer ", "")
    const payload = jwt.verify(token, process.env.SECRET)
    if (!payload) {
      return res.status(401).send({
        success: false,
        message: "unauthorized for this route"
      })
    }
    req.user = payload
    next()
  } catch (error) {
    next(error)
  }
}
module.exports = authmiddleware