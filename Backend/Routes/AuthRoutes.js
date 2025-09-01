const express = require("express");
const movies = require("../Schema/UserSchema.js")

const router = express();

router.post("/signup",async (req,res) => {
    const {email,username,password} = req.body
    console.log(email,username,password)
    const newUser = new User({
        "email":email,
        "username":username,
        "password":password
    })
    await newUser.save()
    res.json({
        "message":"Signed Up Successfully!"
    })
    
})

module.exports = router;

