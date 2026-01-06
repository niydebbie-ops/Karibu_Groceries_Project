const mongoose = require("mongoose");

const produceSchema = new mongoose.Schema({
    name: { type: String, required: true },
    type: { type: String, required: true, minlength: 2 },
    price: { type: Number, required: true },
    totalKgs: { type: Number, required: true },
    branch: { type: String, required: true },
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Produce", produceSchema);