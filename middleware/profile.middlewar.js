const jwt = require("jsonwebtoken");
const BaseError = require("../error/baseError");

module.exports = function profileTokenMiddleware(req, res, next) {
  try {
    const token = req.cookies.accessToken;

    if (!token) {
      return next(BaseError.UnAuthorized("Access token not found"));
    }

    const decode = jwt.verify(token, process.env.ACCESS_TOKEN);
    req.user = decode;

    next()
  } catch (error) {
    throw new Error(error)
  }
};