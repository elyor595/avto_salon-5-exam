const BaseError = require("../error/baseError")
const ModelSchema = require("../schema/model.schema")

const getAllModels = async (req, res,next) => {
    try{
        const models = await ModelSchema.find()

        res.status(200).json(models)
    }catch(error){
        next(error)
    }
}

const addModel = async (req, res,next) => {
    try{
        const {
            full_name,
            photo
        } = req.body

        await ModelSchema.create({full_name, photo})

        res.status(201).json({message: "Addednew model"})
    }catch(error){
        next(error)
    }
}

const getOneModel = async (req, res,next) => {
    try{
        const { id } = req.params

        const foundedModel = await ModelSchema.findById(id)

        if (!foundedModel) {
            return res.status(404).json({message: "Model not found"})
        }

        res.status(200).json(foundedModel)
    }catch(error){
        next(error)
    }
}


const updateModel = async (req, res,next) => {
    try{
         const {
            full_name,
            photo
        } = req.body

        const {id} = req.params

        const foundedModel = await ModelSchema.findById(id)

        if (!foundedModel) {
            res.status(404).json({message: "Model not found"})
        }

        const newModel = await ModelSchema.findByIdAndUpdate(id, {full_name,photo}, {new: true})

        res.status(404).json({message: "Model updated",newModel})
    }catch(error){
        next(error)
    }
}


const deleteModel = async (req, res,next) => {
    try{
        const {id} = req.params

        const foundedModel = await ModelSchema.findById(id)

        if (!foundedModel) {
            res.status(404).json({message: "Model not found"})
        }

        await ModelSchema.findByIdAndDelete(id)

        res.status(201).json({message: "Model deleted"})
    }catch(error){
        next(error)
    }
}

module.exports = {
    getAllModels,
    addModel,
    getOneModel,
    updateModel,
    deleteModel
}