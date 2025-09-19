const jwt = require("jsonwebtoken");
const BaseError = require("../error/baseError");

module.exports = function accessTokennMiddleware(req, res, next) {
  try {
    const token = req.cookies.accessToken;

    if (!token) {
      return next(BaseError.UnAuthorized("Access token not found"));
    }

    const decode = jwt.verify(token, process.env.ACCESS_TOKEN);
    req.user = decode;

    if (req.user.role !== "admin") {
      return next(BaseError.ForbiddenException("You are not admin!"));
    }

    next()
  } catch (error) {
    throw new Error(error)
  }
};