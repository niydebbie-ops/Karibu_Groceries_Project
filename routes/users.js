const express = require("express");
const router = express.Router();
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

// Register
router.post("/register", async (req,res)=>{
    const { name, email, password, role, branch } = req.body;
    try {
        const existing = await User.findOne({email});
        if(existing) return res.status(400).json({msg:"User exists"});
        const hashed = await bcrypt.hash(password, 10);
        const user = new User({name,email,password:hashed,role,branch});
        await user.save();
        res.json({msg:"User registered"});
    } catch(err){ res.status(500).json({error: err.message}); }
});

// Login
router.post("/login", async (req,res)=>{
    const { email, password } = req.body;
    try{
        const user = await User.findOne({email});
        if(!user) return res.status(400).json({msg:"User not found"});
        const match = await bcrypt.compare(password, user.password);
        if(!match) return res.status(400).json({msg:"Invalid credentials"});
        const token = jwt.sign({id:user._id, role:user.role, branch:user.branch}, process.env.JWT_SECRET, {expiresIn:"1d"});
        res.json({token, role:user.role, name:user.name});
    } catch(err){ res.status(500).json({error: err.message}); }
});

module.exports = router;