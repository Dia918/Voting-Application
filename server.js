const express = require('express');
const app = express();
const db = require('./db');
require('dotenv').config();

const bodyParser = require('body-parser');
app.use(bodyParser.json()); //req.body
const PORT = process.env.PORT || 3001;

const {jwtAuthMiddleware} = require('./jwt');

app.get('/', (req, res)=>{ 
    res.send("hello how can i help you in voting");
})


//Import the router files 
const userRoutes = require('./routes/userRoutes');
const candidateRoutes = require('./routes/candidateRoutes');

//use the routes 
app.use('/user', userRoutes);
app.use('/candidate', jwtAuthMiddleware, candidateRoutes);


app.listen(PORT, ()=>{
    console.log(`listening on port 3001 `);
});