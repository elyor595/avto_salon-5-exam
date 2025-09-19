const { Schema, model } = require("mongoose") 
const ModelSchema = new Schema({
    full_name: {
        type: String,
        allowNull: false,
        required: [true, "full_name bo'sh bo‘lmasligi kerak"],
        minLength: [2, "full_name kamida 2 ta harf bo‘lishi kerak"],
        match: [/^[a-zA-Z]+$/, "faqatgina harf bo‘lishi kerak"]
    },
    photo: {
        type: String,
        allowNull: false
    }
},
{
   timeseries: true,
   versionKey: false
})

// model yaratamiz
module.exports = model("Model", ModelSchema)
