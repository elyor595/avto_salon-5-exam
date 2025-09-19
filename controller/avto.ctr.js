const AvtoSchema = require("../schema/avto.schema");

const getAvtosByModel = async (req, res, next) => {
    try {
        const { modelId } = req.params
        const avtos = await AvtoSchema.find({ modelId }).populate("modelId", "name -_id")

        res.status(200).json(avtos)
    } catch (error) {
        next(error)
    }
}

const getAllAvtos = async (req, res, next) => {
    try {
        const avtos = await AvtoSchema.find().populate("modelId", "-_id")

        res.status(200).json(avtos)
    } catch (error) {
        next(error)
    }
}

const addAvto = async (req, res, next) => {
    try {
        const { modelId, title, tanirofka, price, motor, year, color, distance, gearBook, description, photo } = req.body;

        await AvtoSchema.create({ modelId, title, tanirofka, price, motor, year, color, distance, gearBook, description, photo });

        res.status(201).json({
            message: "Added new avto"
        });
    } catch (error) {
        next(error);
    }
};


const getOneAvto = async (req, res, next) => {
    try {
        const { id } = req.params

        const foundedAvto = await AvtoSchema.findById(id)

        if (!foundedAvto) {
            return res.status(404).json({
                message: "Avto not found"
            })
        }

        res.status(200).json(foundedAvto)
    } catch (error) {
        next(error)
    }
}

const updateAvto = async (req, res, next) => {
    try {
        const { modelId, title, tanirofka, price, motor, year, color, distance, gearBook, deseription, photo } = req.body
        const { id } = req.params

        const foundedAvto = await AvtoSchema.findById(id)

        if (!foundedAvto) {
            return res.status(404).json({
                message: "Avto not found"
            })
        }

        await AvtoSchema.findByIdAndUpdate(
            id,
            { modelId, title, tanirofka, price, motor, year, color, distance, gearBook, deseription, photo },
            { new: true }
        )

        res.status(201).json({
            message: "Avto updated"
        })
    } catch (error) {
        next(error)
    }
}

const deleteAvto = async (req, res, next) => {
    try {
        const { id } = req.params

        const foundedAvto = await AvtoSchema.findById(id)

        if (!foundedAvto) {
            return res.status(404).json({
                message: "Avto not found"
            })
        }

        await AvtoSchema.findByIdAndDelete(id)

        res.status(201).json({
            message: "Avto deleted"
        })
    } catch (error) {
        next(error)
    }
}


module.exports = {
    getAllAvtos,
    getOneAvto,
    getAvtosByModel,
    addAvto,
    updateAvto,
    deleteAvto
}
