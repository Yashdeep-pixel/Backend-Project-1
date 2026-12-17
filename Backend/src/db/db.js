const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();

async function connectdb(){
    await mongoose.connect(process.env.MONGO_URL)
    console.log('Database connected');
}

module.exports = connectdb;