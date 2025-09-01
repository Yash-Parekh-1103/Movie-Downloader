const express = require("express");
const MongoConnected = ("./Config/dbConnect.js");
const cors = require("cors");
const app = express();
const router = require("../Backend/Routes/AuthRoutes.js")
app.use(cors())
app.use(express.json())

app.listen(8080,async () => {
    console.log("App Started")
    await MongoConnected;
})

app.get("/",async (req,res) => {
    res.send("Welcome To Movie Downloader!")
})

