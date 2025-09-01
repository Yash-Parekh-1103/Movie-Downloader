const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({
    "email":String,
    "Username":String,
    "password":String
})

const movies = mongoose.model("movies",UserSchema)

module.exports = movies