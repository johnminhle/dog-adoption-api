const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const dogSchema = new Schema({
    name: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        required: true
    },
    adoptedStatus: {
        type: Boolean,
        default: false
    }
});

const Dog = mongoose.model('Dog', dogSchema);

module.exports = Dog;