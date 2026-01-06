const express = require("express");
const router = express.Router();
const CreditSale = require("../models/CreditSale");

// Add Credit Sale
router.post("/add", async (req,res)=>{
    try{
        const credit = new CreditSale(req.body);
        await credit.save();
        res.json({msg:"Credit sale recorded"});
    } catch(err){ res.status(500).json({error: err.message}); }
});

// Get all credit sales
router.get("/", async (req,res)=>{
    try{
        const credits = await CreditSale.find();
        res.json(credits);
    } catch(err){ res.status(500).json({error: err.message}); }
});

module.exports = router;