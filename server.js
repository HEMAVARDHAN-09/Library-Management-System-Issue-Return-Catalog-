const express = require('express');
let products=require('./'product)
const app = express();
const port = 3000;

//app.METHOD(PATH, HANDLER);
app.get('/', (req, res) => {
  res.send('Welcome to the Server!');
}); 

app.get('/products', (req, res) => {
    

app.get('/profile', (req, res) => {
    res.json({
        name: 'Hemavardhan',
        batch:'CSE-AIML',
    });
});

app.listen(port, () => {
  console.log(`Server is running on ${port}`);
});