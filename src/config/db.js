const mongoose = require('mongoose');

const { MONGO_URI } = require('./env');

mongoose.connect(MONGO_URI)
    .then( () => {
        console.log('MongoDB Connected');
    })
    .catch( (error) => {
        console.log('DB Connection Error', error);
    });