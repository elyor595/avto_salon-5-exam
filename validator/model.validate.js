const joi = require("joi")

module.exports = function modelValidator(data){
    try{
        const validate = joi.object({
            full_name: joi.string().min(2).max(20),
            photo: joi.string().required(),
        })
        return validate.validate(data)
    }catch(error){
        throw new Error(error.message)
    }
}