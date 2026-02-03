const errormiddleware = (err, req, res, next) => {
  console.log(err.name);

  if (err.name == "MongoServerError") {
    return res.status(409).send({
      success: false,
      message: "the username already exists"
    })
  }
  if (err.name == "TokenExpiredError") {
    return res.status(401).send({
      success: false,
      message: "session expired login again"
    })
  }
  if (err.name == "JsonWebTokenError") {
    return res.status(400).send({
      success: false,
      message: "Token is invalid"
    })
  }
  if (err.name == "ValidationError") {
    const messages = Object.values(err.errors).map(e => e.message)
    return res.status(400).send({
      success: false,
      message: messages
    })
  }
}

module.exports = errormiddleware