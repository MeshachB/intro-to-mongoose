const mongoose = require('mongoose'); 

const customerSchema = new moongoose.Schema({
    name: String, 
    age: Number
}); 

module.exports = mongoose.model('Customer', customerSchema);