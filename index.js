require('dotenv').config()
const express = require('express');

const app = express();
const port = 4000;

app.get('/', (req, res) => {
  res.send('Hello World 123!');
});

app.get('/twitter', (req, res) => {
    res.send("com/mazharul95")
})

app.get('/login', (req, res) => {
    res.send("<h1>Please Login your System</h1>")
})

app.get('/youtube', (req, res)=>{
    res.send("<h2>My name is Mazharul Islam</h2>")
})

app.listen(process.env.PORT, (req, res) => {
  console.log(`Example app listening on port ${port}`);
});

