const validateModel = require("../validator/models.validate");
const BaseError = require("../error/baseError");

module.exports = function (req, res, next) {
    const { error } = validateModel(req.body);
    if (error) {
        return next(BaseError.BadRequest(error.message));
    }
    next();
};