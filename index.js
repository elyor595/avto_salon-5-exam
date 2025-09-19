const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db.config");
const modelRouter = require("./router/model.routes");
const avtoRouter = require("./router/avto.routes");
const authRouter = require("./router/auth.routes");
const cookieParser = require("cookie-parser")
// const logger = require("./utils/logger")
require("dotenv").config()

const app = express();
const PORT = process.env.PORT || 3000;
app.use(cors());
app.use(express.json());
app.use(cookieParser())


// router
app.use(modelRouter)
app.use(avtoRouter)
app.use(authRouter)

// logger
// logger.error("Error logger")
// logger.warn("Warning logger")
// logger.info("Info logger")
// logger.debug("Debug logger")

// MongoDB ga ulanish
connectDB();

app.listen(PORT, () => {
  console.log(`Server is running at: ${PORT}`);
});
