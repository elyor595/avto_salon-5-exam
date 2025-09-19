const validateAvto = require("../validator/avtos.validate");
const BaseError = require("../error/baseError");

module.exports = function (req, res, next) {
    const { error } = validateAvto(req.body);
    if (error) {
        return next(BaseError.BadRequest(error.message));
    }
    next();
};
