const express = require('express');
const app = express();

const port = 3000;
const path = require('path'); // static file serve karne ke liye path module ko import karte hain

app.get('/', (_req, res) => {
  res.send('Hello World!');
});

app.get('/about', (_req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'about.html')); //static method se file access kar rahe hain
});

app.get('/contact', (_req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'contact.html')); //static method se file access kar rahe hain
});

app.get('/services', (_req, res) => {
  res.send('Services Page');
});

app.get('/products', (_req, res) => {
  res.send('Products Page');
});

app.get('/books/:bookName', (_req, res) => {
  res.send("You Looking for : " + _req.params.bookName); // dynamic route k though access kar rahe hain
});

app.get('/books/:bookName/author/:authorName', (_req, res) => {  // Nasted route k through access kar rahe hain
  res.send("You Looking for : " + _req.params.bookName + " by : " + _req.params.authorName); 
});




    app.listen(port, () => {
    console.log("server is started on port " + port);
});