require('dotenv').config()
const express = require("express");

const app = express();

const port = 3000;

app.get('/' , (req , res) => {
    res.send("bc chaalu hai")
});

app.listen(process.env.PORT , (req, res) => {
    console.log(`server kam kr rha hai on ${port}`);
})



