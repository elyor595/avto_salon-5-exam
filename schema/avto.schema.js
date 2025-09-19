const { Schema, model } = require("mongoose");

const Avto = new Schema(
  {
    modelId: {
      type: Schema.Types.ObjectId,
      ref: "Model", 
      required: true,
    },
    title: {
      type: String,
      required: [true, "Mashina nomi bosh bo‘lmasligi kerak"],
      minLength: [3, "Mashina nomi kamida 3 ta harf bo‘lishi kerak"],
    },
    tanirofka: {
      type: String,
      required: true,
    },
    price: {
      type: Number,
      required: true,
    },
    motor: {
      type: String,
      required: true,
    },
    year: {
      type: Number,
      required: true,
    },
    color: {
      type: String,
      required: true,
    },
    distance: {
      type: Number,
      required: true,
    },
    gearBook: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    photo: {
        type: String,
        required: true
    }
  },
  {
    versionKey: false,
    timestamps: true,
  }
);

const AvtoSchema = model("Avto", Avto);
module.exports = AvtoSchema;
