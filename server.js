const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require("body-parser");


const app = express();

//Imports of API'S
let EmployList = require('./routes/employeeDetailsRoutes')


app.use(cors());
app.use(express.json());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({extended: true}));
require('dotenv').config();


//Routes
app.use('/api', EmployList);


app.listen(process.env.port, (err) => {
    if(err){
        console.log('Error in starting the server');
    } else {
        console.log(`Server started successfully at port ${process.env.port}`);
    }
});

mongoose.connect(process.env.database);
mongoose.connection.on("connected", (err) => {
    if(err){
        console.log('Error in connecting database');
    } else {
        console.log('Connected to database at port 27017');
    }
})