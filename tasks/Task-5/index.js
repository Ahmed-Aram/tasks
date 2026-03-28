const express = require('express');
const app = express();
const port = 3000;


app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});


app.get('/', (req, res) => {
  res.send('Welcome to Home');
});
app.get('/about', (req, res) => {
  res.send('Welcome to About page');
});

app.get('/contact', (req, res) => {
  res.send('Welcome to Contact page');
});

app.get('/products', (req, res) => {
  res.send('Welcome to Products page');
});