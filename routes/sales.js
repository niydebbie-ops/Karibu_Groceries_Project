const express = require("express");
const router = express.Router();
const Sale = require("../models/Sale");
const Produce = require("../models/Produce");

// Add Sale
router.post("/add", async (req,res)=>{
    const { produceName, kgsSold, amountPaid, buyerName, agentName, branch } = req.body;
    try{
        const produce = await Produce.findOne({name: produceName, branch});
        if(!produce) return res.status(400).json({msg:"Produce not found"});
        if(produce.totalKgs < kgsSold) return res.status(400).json({msg:"Not enough stock"});
        produce.totalKgs -= kgsSold;
        await produce.save();

        const sale = new Sale({produceName,kgsSold,amountPaid,buyerName,agentName,branch});
        await sale.save();
        res.json({msg:"Sale recorded"});
    } catch(err){ res.status(500).json({error: err.message}); }
});

// Get All Sales
router.get("/", async (req,res)=>{
    try{
        const sales = await Sale.find();
        res.json(sales);
    } catch(err){ res.status(500).json({error: err.message}); }
});

module.exports = router;
