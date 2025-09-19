const joi = require("joi")

module.exports = function avtoValidator(data){
    try{
        const validate = joi.object({
            modelId: joi.string().required(),
            title: joi.string().min(3).required(),
            price: joi.number().required(),
            tanirofka : joi.string().required(),
            motor: joi.string().required(),
            year: joi.number().required(),
            color: joi.string().required(),
            distance: joi.number().required(),
            gearBook: joi.string().required(),
            description: joi.string().required(),
            photo: joi.string().required(),
        })
        return validate.validate(data)
    }catch(error){
        throw new Error(error.message)
    }
}