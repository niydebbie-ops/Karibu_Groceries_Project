
const express = require("express");
const router = express.Router();
const Produce = require("../models/Produce");

// Add Produce
router.post("/add", async (req,res)=>{
    const { name, type, price, totalKgs, branch } = req.body;
    try{
        const produce = new Produce({name,type,price,totalKgs,branch});
        await produce.save();
        res.json({msg:"Produce added"});
    } catch(err){ res.status(500).json({error: err.message}); }
});

// Get All Produce
router.get("/", async (req,res)=>{
    try{
        const produce = await Produce.find();
        res.json(produce);
    } catch(err){ res.status(500).json({error: err.message}); }
});

module.exports = router;
