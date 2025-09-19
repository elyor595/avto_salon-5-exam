const {Router} = require("express")
const { getAllModels, getOneModel, addModel, updateModel, deleteModel } = require("../controller/model.ctr")
const accesTokenMiddleware = require("../middleware/accesToken.middleware")


const modelRouter = Router()


modelRouter.get("/get_all_models", getAllModels)
modelRouter.get("/get_one_model/:id", getOneModel)
modelRouter.post("/add_model", accesTokenMiddleware,addModel)
modelRouter.put("/update_model/:id",accesTokenMiddleware, updateModel)
modelRouter.delete("/delete_model/:id", accesTokenMiddleware,deleteModel)


module.exports = modelRouter