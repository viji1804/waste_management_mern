const mongoose = require("mongoose");
const Waste = new mongoose.Schema({
    name: { type: String, required: true,unique:true },
    collectionDate: { type: Date, required: true },
    vehicleID: { type: String, required: true },
    quantity:{type:Number,required:true},
})
module.exports = mongoose.model("Waste", Waste);