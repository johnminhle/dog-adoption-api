const mongoose = require('mongoose');
const DB_URI = process.env.DB_URI;

const connect = () => mongoose.connect(DB_URI)

module.exports = connect;