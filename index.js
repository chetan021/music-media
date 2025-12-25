const express = require('express');

//Create an instance of an Express application
const app = express();
//Define the port number
const port = 3000;

//Define a route handler for the root URL
app.get('/', (req, res) => {
    res.send('Hello World!');
});

//Define a route handler for the /login URL
app.get('/login', (req, res) => {
    res.send('Login Page');
});

//Define a route handler for the /home URL
app.get('/home', (req, res) => {
    res.send('Home Page');
});

//Handle undefined routes with a 404 response
app.all('*', (req, res) => {
    res.status(404).send('404 Not Found');
});

//Start the server and listen on the defined port
app.listen(port, () => {
    console.log(`Example app listening at http://localhost:${port}`);
})
