require('dotenv').config()
const express = require("express");

const app = express();

const port = 3000;

app.get('/' , (req , res) => {
    res.send("bc chaalu hai")
});
app.get('/insta' , (req , res) => {
    res.send("<h1>bhai chl rha hai</h1>")
});
app.get('/login' ,(req , res) =>{
    res.json({
  "messageId": "msg_98765",
  "timestamp": "2026-12-13T05:15:00Z",
  "sender": {
    "id": "usr_101",
    "name": "Aarav"
  },
  "recipientId": "usr_202",
  "content": "Hey, are we still meeting at 5 PM?",
  "attachments": [],
  "isRead": false,
  "metadata": null
}
)
})

app.listen(process.env.PORT , (req, res) => {
    console.log(`server kam kr rha hai on ${port}`);
})



