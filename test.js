require('dotenv').config();

const dns = require('dns');

dns.setServers(['1.1.1.1', '8.8.8.8']);

const mongoose = require('mongoose');

mongoose.connect(process.env.DB_URI)
    .then(() => {
        console.log('MongoDB Atlas connected!');
        process.exit(0);
    })
    .catch(error => {
        console.log('Connection error:', error.message);
        process.exit(1);
    });