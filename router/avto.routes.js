const {Router} = require("express")
const { getAllAvtos, getOneAvto, addAvto, updateAvto, deleteAvto } = require("../controller/avto.ctr")
const accesTokenMiddleware = require("../middleware/accesToken.middleware")


const avtoRouter = Router()


avtoRouter.get("/get_all_avtos", getAllAvtos)
avtoRouter.get("/get_one_avto/:id", getOneAvto)
avtoRouter.post("/add_avto",accesTokenMiddleware, addAvto)
avtoRouter.put("/update_avto/:id",accesTokenMiddleware, updateAvto)
avtoRouter.delete("/delete_avto/:id", accesTokenMiddleware,deleteAvto)


module.exports = avtoRouter