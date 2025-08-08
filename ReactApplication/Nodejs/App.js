const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');

const app = express();
const port = 3000;
const os = require('os');
require('dotenv').config();

const router1 = require('./routers/PlacementRouter');

//const router = require('./routers/StudentRouter');


mongoose.connect(process.env.MongoUrl, {
    useNewUrlParser: true,
    useUnifiedTopology: true
}).then(() => {
    console.log('Connected to MongoDB');
}).catch(err => {
    console.error('MongoDB Connection error: ',err);
});

app.get('/', (req, res) => {
    res.send(`
        <h2>Mongo DB Information</h1>`);
});

app.use(express.json());

app.use('/api/placement', router1);

app.listen(port, () => {
    console.log(`Server running http://localhost:${port}/`);
});

