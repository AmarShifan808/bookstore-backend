const mongoose = require('mongoose')

const userSchema = new mongoose.Schema({
    title:{
        type : String,
        required: true
    },
    author:{
        type : String,
        required: true
    },
    noOfPages:{
        type : Number,
        required: true
    },
    imageURL:{
        type : String,
        default: true
    },
    price:{
        type : Number,
        default: true
    },
    discountPrice:{
        type : Number,
        default: true
    },
    abstract:{
        type : String,
        default: true
    },
    publisher:{
        type : String,
        default: true
    },
    language:{
        type : String,
        default: true
    },
    isbn:{
        type : String,
        default: true
    },
    category:{
        type : String,
        default: true
    },
    uploadImages:{
        type : Array,
        default: true
    },
    userMail:{
        type : String,
        default: true
    },
    status:{
        type : String,
        default: "pending"
    },
    boughtBy:{
        type : String,
        default: ""
    },
})

const books = mongoose.model('books', userSchema)
module.exports = books