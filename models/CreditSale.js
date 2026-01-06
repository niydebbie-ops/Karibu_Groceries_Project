const mongoose = require("mongoose");

const creditSaleSchema = new mongoose.Schema({
    buyerName: { type: String, required: true, minlength: 2 },
    nin: { type: String, required: true },
    location: { type: String, required: true },
    contact: { type: String, required: true },
    amountDue: { type: Number, required: true },
    agentName: { type: String, required: true },
    dueDate: { type: Date, required: true },
    produceName: { type: String, required: true },
    type: { type: String, required: true },
    tonnage: { type: Number, required: true },
    dispatchDate: { type: Date, required: true }
});

module.exports = mongoose.model("CreditSale", creditSaleSchema);