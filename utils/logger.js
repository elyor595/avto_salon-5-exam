const { createLogger, format, transports } = require('winston');
const { combine, timestamp, prettyPrint, printf, colorize } = format;
require("winston-mongodb")

const myFormat = printf(({ level, message, timestamp }) => {
  return `[${timestamp}] (${level}): ${message}`;
});

const logger = createLogger({
    level: 'debug',
    format: combine(
        timestamp(),
        colorize(), 
        myFormat
    ),
    transports: [
        new transports.Console(),
        new transports.File({filename: "./log/all-log.log"}),
        new transports.MongoDB({db: "mongodb+srv://elyorbekbakhtiyarov5_db_user:PRsvGrubSLIIhrJ9@cluster0.b9zihdi.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0"})
    ]
})
   
module.exports = logger