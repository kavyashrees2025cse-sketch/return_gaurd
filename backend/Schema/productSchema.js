
const mongoose = require('mongoose');

let productSchema = mongoose.Schema({
    name:{
        type:String,
        required:[true,"Product Name Is mandatory"],
        minlength:[2,"Product name must contain at least 2 characters"],
        unique:true
    },
    category:{
        type:String,
        required:[true,"Category Is mandatory"]
    },
    description:{
        type:String,
        required:[true,"Description Is mandatory"]
    },
    image:{
        type:String,
        required:[true,"Product Image Is mandatory"]
    },
    price:{
        type:Number,
        required:[true,"Price Is mandatory"],
        min:[1,"Price must be positive"]
    },
    stock:{
        type:Number,
        required:[true,"Stock Is mandatory"],
        min:[0,"Stock cannot be negative"]
    },
    returnEligible:{
        type:Boolean,
        default:true
    }
},{timestamps:true})

let productModel = mongoose.model("products",productSchema)

module.exports = productModel;
