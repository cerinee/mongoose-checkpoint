let mongoose = require('mongoose')

let personSchema = new mongoose.Schema({
    name:{
        type: String,
        required: true,
        min: 3,
    },
    age:{
        type: Number,
        required: true,
    },
    favoriteFoods:{
        type: [String],
        required: true,
        
    }
})
const Person = mongoose.model('Person', personSchema);

module.exports = Person